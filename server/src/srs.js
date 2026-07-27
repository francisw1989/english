/** Simplified SM-2 style scheduler for vocabulary cards. */

const LEARNING_STEPS_MINUTES = [10, 1440]; // 10 min, then 1 day

function nowIso() {
  return new Date().toISOString();
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60 * 1000).toISOString();
}

function addDays(date, days) {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
}

/**
 * @param {object|null} state existing user_word_state row or null for brand new
 * @param {0|1|2|3} rating Again/Hard/Good/Easy
 */
function applyRating(state, rating) {
  const base = state || {
    status: 'new',
    ease: 2.5,
    interval_days: 0,
    repetitions: 0,
    learning_step: 0,
    due_at: null,
  };

  let { status, ease, interval_days, repetitions, learning_step } = base;
  const now = new Date();
  let due_at;

  if (rating === 0) {
    // Again
    status = 'learning';
    learning_step = 0;
    repetitions = 0;
    due_at = addMinutes(now, LEARNING_STEPS_MINUTES[0]);
  } else if (status === 'new' || status === 'learning') {
    if (rating === 1) {
      // Hard: stay on current learning step (or restart if new)
      status = 'learning';
      learning_step = Math.max(0, learning_step);
      due_at = addMinutes(now, LEARNING_STEPS_MINUTES[learning_step] || 10);
    } else {
      // Good / Easy advance learning
      const nextStep = learning_step + (rating === 3 ? 2 : 1);
      if (nextStep >= LEARNING_STEPS_MINUTES.length) {
        status = 'review';
        repetitions = 1;
        interval_days = rating === 3 ? 4 : 1;
        ease = Math.max(1.3, ease + (rating === 3 ? 0.15 : 0));
        learning_step = LEARNING_STEPS_MINUTES.length;
        due_at = addDays(now, interval_days);
      } else {
        status = 'learning';
        learning_step = nextStep;
        due_at = addMinutes(now, LEARNING_STEPS_MINUTES[learning_step]);
      }
    }
  } else {
    // review
    if (rating === 1) {
      ease = Math.max(1.3, ease - 0.15);
      interval_days = Math.max(1, interval_days * 1.2);
      repetitions += 1;
      due_at = addDays(now, interval_days);
    } else if (rating === 2) {
      ease = Math.max(1.3, ease);
      interval_days = Math.max(1, interval_days * ease);
      repetitions += 1;
      due_at = addDays(now, interval_days);
    } else {
      ease = Math.min(3.0, ease + 0.15);
      interval_days = Math.max(1, interval_days * ease * 1.3);
      repetitions += 1;
      due_at = addDays(now, interval_days);
    }
    status = 'review';
  }

  return {
    status,
    ease: Math.round(ease * 100) / 100,
    interval_days: Math.round(interval_days * 100) / 100,
    repetitions,
    learning_step,
    due_at,
    last_result: rating,
    updated_at: nowIso(),
  };
}

module.exports = { applyRating, nowIso };
