//1.创建阶段（处理所有声明、作用域、this指向）：
// 创造Global exe context（全局执行上下文）
// 将代码压到call stack 栈中（压栈
// heap堆里创建函数对象main，在call stack 栈中创建一个变量main指向堆中的函数对象

//2.执行阶段
// 执行main（变量和函数声明有变量提升）
// 由Global exe context-->进入[main exe Context]新的上下文中
// 又进行创建阶段和执行阶段
// 2.1创建阶段(变量user，age；函数sayHi)
// 变量提升(let const var)、(let被锁死在一个TDZ（暂时性死区）里)
// 2.2执行阶段
//
// sayHi()进入新的上下文由[main exe Context]-->进入[sayHi exe Context]
// 2.2.1创建阶段
// 2.2.2执行阶段
// 一个栈里所有东西都结束之后，弹栈（弹出sayHi）

main();

function main() {
  console.log(user); //undefined
  var user = { name: "xiaoyao" };

  console.log(age);
  var age = 33;

  sayHi();
  function sayHi() {
    console.log("hi");
  }
}
