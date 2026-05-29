//CRUD功能+数据存储

// 本地存储的key
const POLLS_KEY = "polls";

//显示所有投票 从 localStorage 加载投票数据
export function loadPolls() {
  const data = localStorage.getItem(POLLS_KEY);
  return data ? JSON.parse(data) : [];
}

//保存投票 保存投票数据到 localStorage
export function savePolls(polls) {
  localStorage.setItem(POLLS_KEY, JSON.stringify(polls));
}

//创建投票
export function createPoll(poll) {
  const polls = getPolls();
  polls.push(poll);
  savePolls(polls);
}

//更新投票
export function updatePoll(pollId, updates) {
  const polls = getPolls();
  const index = polls.findIndex((p) => p.id == pollId);
  if (index !== -1) {
    polls[index] = { ...polls[index], ...updates };
    savePolls(polls);
  }
}

//删除投票
export function deletePoll(pollId) {
  let polls = getPolls();
  polls = polls.filter((p) => p.id != pollId);
  savePolls(polls);
}

// 获取所有投票（并自动更新过期状态）
export function getPolls() {
  let polls = loadPolls();
  polls = updatePollStatus(polls);
  return polls;
}

// 根据ID获取投票
export function getPollById(id) {
  const polls = getPolls();
  return polls.find((p) => p.id == id) || null;
}

//获取我创建的投票
export function getMyPolls(userId) {
  return getPolls().filter((p) => p.creatorId === userId);
}

//自动更新投票状态（过期→结束）
export function updatePollStatus(polls) {
  const now = Date.now();
  return polls.map((p) => {
    if (now > p.deadline) {
      p.status = "ended";
    } else {
      p.status = "active";
    }
    return p;
  });
}

//投票逻辑
export function vote(pollId, optionId, userId) {
  const poll = getPollById(pollId);
  if (!poll) return false;

  //已投过，不能投
  if (poll.voters.includes(userId)) return false;
  //已结束，不能投
  if (poll.status === "ended") return false;

  // 票数+1
  poll.options.find((o) => o.id == optionId).votes++;
  poll.totalVotes++;
  poll.voters.push(userId); // 记录已投用户

  updatePoll(pollId, poll);
  return true;
}

//判断当前用户是否投过票
export function hasVoted(pollId, userId) {
  const poll = getPollById(pollId);
  if (!poll) return false;
  return poll.voters.includes(userId);
}

//判断是不是创建者
export function isCreator(pollId, userId) {
  const poll = getPollById(pollId);
  return poll && poll.creatorId === userId;
}
