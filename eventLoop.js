async function async1() {
  console.log("async1 start");
  await async2(); //立即执行
  //js单线程防止阻塞的一种执行机制
  // 一遇到阻塞就放到任务队列里，async2后的任务都放到任务队列里，等所有同步任务执行结束后再执行任务队列里
  console.log("async1 end"); //微任务（await之后的所有代码都是微任务
}

async function async2() {
  console.log("async2");
}

console.log("script start");

setTimeout(function () {
  console.log("setTimeout"); //宏任务队列
}, 0);
//globalThis最顶尖的对象-window/global
//宏任务队列（Macro-tasks-queue）
//微任务队列（Micro-tasks-queue）

async1(); //执行

//同步，创建一个Promise对象
new Promise(function (resolve) {
  console.log("promise1");
  resolve(); //成功
}).then(function () {
  //.then放在异步任务的微任务队列里
  //Promise是一个等待，所以.then是异步
  console.log("promise2");
});

console.log("script end");

//任务队列，宏任务，微任务
//script start
//script end
//promise1
//promise2
//setTimeout
//async1 start
// async2
// async1 end

//正确答案
//script start
//async1 start
// async2
// promise1
// script end
// (结束同步代码)
// 异步队列里先处理微任务队列
// async1 end
// promise2
// 最后执行宏任务
// setTimeout
