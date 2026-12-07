import api from '../api.js';

let _candidates = [];
const _onupdateCallbacks = new Set();

function _updateRankings() {
  const sorted = [..._candidates].sort((a, b) => b.votes - a.votes);
  sorted.forEach((c, i) => {
    c.ranking = i + 1;
    _onupdateCallbacks.forEach((cb) => cb(c));
  });
}

function _vote(user, candidateId, addVote, broadcast) {
  const candidate = _candidates.find((c) => c.id == candidateId);
  if (candidate) {
    if (broadcast) {
      api.sendMessage({ user: user, id: candidateId, addVote: addVote });
    }

    addVote ? candidate.votes++ : candidate.votes--;

    _updateRankings();
  } else if (broadcast) {
    throw new Error('Entry not found. Please refresh the page and try again.');
  }
}

api.onmessage((msg) => {
  _vote(msg.user, msg.id, msg.addVote, false);
});

export default {
  async candidates() {
    const response = await fetch('/api/candidate');
    if (!response.ok) {
      throw new Error('Unable to load entries. Please try again.');
    }
    const j = await response.json();
    _candidates = j.candidate;
    const sorted = [..._candidates].sort((a, b) => b.votes - a.votes);
    sorted.forEach((c, i) => {
      c.ranking = i + 1;
    });
    return _candidates;
  },

  vote(user, candidateId, addVote) {
    _vote(user, candidateId, addVote, true);
  },

  onupdate(callback) {
    _onupdateCallbacks.add(callback);
    return () => _onupdateCallbacks.delete(callback);
  },
};
