import candidateService from './candidate.js';

let _user = {
  email: '',
  id: '',
  votes: [],
};

export default {
  async login(email) {
    if (email && email.match(/.+@.+\..+/)) {
      const response = await fetch('/api/login', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email }),
      });
      if (!response.ok) {
        throw new Error('Unable to log in. Please try again.');
      }
      _user = await response.json();

      localStorage.setItem('email', email);
    } else {
      throw new Error('Invalid email for login');
    }
  },

  async user() {
    if (!_user.email) {
      const email = localStorage.getItem('email');
      if (email) {
        await this.login(email);
      }
    }
    return _user;
  },

  async logout() {
    const response = await fetch('/api/logout', { method: 'POST' });
    if (!response.ok) {
      throw new Error('Unable to log out. Please try again.');
    }
    localStorage.removeItem('email');
    _user = { email: '', id: '', votes: [] };
  },

  get loggedIn() {
    return _user.email !== '';
  },

  get isAdmin() {
    return this.loggedIn && _user.email === 'admin@byu.edu';
  },

  votedFor(candidateId) {
    return this.loggedIn && _user.votes.includes(candidateId);
  },

  vote(candidateId, addVote) {
    if (!this.loggedIn) {
      return false;
    }

    const prevVotedFor = _user.votes.includes(candidateId);
    if (addVote && !prevVotedFor) {
      if (_user.votes.length >= 3) {
        return false;
      }
    } else if (addVote || !prevVotedFor) {
      return true;
    }

    const previousVotes = _user.votes;
    _user.votes = addVote
      ? [...previousVotes, candidateId]
      : previousVotes.filter((c) => c !== candidateId);
    try {
      candidateService.vote(_user, candidateId, addVote);
    } catch (error) {
      _user.votes = previousVotes;
      throw error;
    }

    return true;
  },
};
