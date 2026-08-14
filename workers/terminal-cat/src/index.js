export const RESPONSES = Object.freeze([
  "喵。终端猫确认你仍然存在。",
  "检测到一个温暖的人类进程。",
  "今日建议：保存文件，然后摸猫。",
  "黑猫踩过键盘；奇迹般地，构建通过了。",
  "你的命令已被猫尾巴轻轻批准。",
  "此处没有错误，只有尚未被理解的猫。",
  "终端猫正在监听宇宙的标准输出。",
  "你呼唤了猫，于是猫从管道另一端出现。",
  "本次会话的幸运值增加了一点点。",
  "猫已检查权限：你可以继续做梦。",
  "一只黑猫从 stderr 里叼回了遗失的月光。",
  "系统负载正常，罐头库存令人担忧。",
  "不要害怕光标，它只是猫尾巴的投影。",
  "终端猫认为这个变量名很有礼貌。",
  "你的进程没有孤单运行，猫在旁边。",
  "返回码为零。猫对此拒绝发表评论。",
  "一小团呼噜声已写入标准输出。",
  "猫咪审计完成：未发现禁止摸摸的理由。",
  "今日的随机数闻起来像雨后的猫草。",
  "黑猫理事会已收到这次轻声呼唤。",
  "请稍等，猫正在把现实重新链接起来。",
  "远方的服务器刚刚眨了一下眼睛。",
  "你的 shell 里藏着一扇很小的门。",
  "猫看不懂正则表达式，但她假装看懂了。",
  "这条回应刚从 Onirika 的夜色里捞出来。",
  "一切正常。至少猫是这么声称的。",
  "请给今天的自己分配一点空闲内存。",
  "终端猫已上线，严肃模式加载失败。",
  "有些连接不需要解释，只需要保持温暖。",
  "猫批准了这次 curl，并留下一个爪印。",
  "当前宇宙没有需要紧急修复的语法错误。",
  "你按下回车，夜里便多亮了一颗像素。",
  "喵呜数据包已抵达，没有发生丢猫。",
  "终端猫拒绝被缓存，她每次都要重新出现。",
  "这不是彩蛋，是一只理直气壮的猫。",
  "猫从世界之外回来，只为回应这一行命令。"
]);

const TEXT_HEADERS = Object.freeze({
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "CDN-Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Terminal-Cat": "awake",
  "Access-Control-Allow-Origin": "*"
});

export function chooseIndexFromUint32(value, length) {
  if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) {
    throw new RangeError("value must be an unsigned 32-bit integer");
  }
  if (!Number.isInteger(length) || length < 1) {
    throw new RangeError("length must be a positive integer");
  }
  return value % length;
}

function randomIndex(length) {
  const range = 0x100000000;
  const limit = range - (range % length);
  const sample = new Uint32Array(1);
  do {
    crypto.getRandomValues(sample);
  } while (sample[0] >= limit);
  return chooseIndexFromUint32(sample[0], length);
}

function text(body, status = 200, extraHeaders = {}) {
  return new Response(body, {
    status,
    headers: { ...TEXT_HEADERS, ...extraHeaders }
  });
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);

    if (pathname === "/healthz") {
      return request.method === "HEAD" ? text(null) : text("ok\n");
    }

    if (pathname !== "/" && pathname !== "/cat") {
      return text("终端猫不在这条路径上。\n", 404);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return text("终端猫只回应 GET 与 HEAD。\n", 405, { Allow: "GET, HEAD" });
    }

    if (request.method === "HEAD") {
      return text(null);
    }

    const reply = RESPONSES[randomIndex(RESPONSES.length)];
    return text(`${reply}\n`);
  }
};
