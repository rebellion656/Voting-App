//登录工具，用来判断登录状态

// 登录、登出、判断是否登录、获取当前用户ID

// 有没有登录
export function isAuthenticated() {
  return !!localStorage.getItem("userId");
}
// 登录：保存用户ID
export function login(userId) {
  localStorage.setItem("userId", userId);
}

// 登出：清除
export function logout() {
  localStorage.removeItem("userId");
}
// 获取当前登录用户ID
export function getCurrentUserId() {
  return localStorage.getItem("userId") || "";
}
