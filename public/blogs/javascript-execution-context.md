![JavaScript Execution Context](/images/js-execution-context.png)

What if I told you that JavaScript starts working before it executes the very first line of your program?

It sounds strange at first. We often imagine JavaScript reading our code from top to bottom, executing one statement after another. And that's true — *during* execution. But there's an important step that happens even before that.

Let's look at a simple example. If you want to see this in action, open your browser's DevTools, paste this snippet into the console, and hit enter:

```javascript
function demoExecutionContext() {
    debugger; // The browser will pause execution here
    
    console.log(message); // undefined
    greet();              // "Hello!"
    
    var message = "Hello, World!";
    
    function greet() {
        console.log("Hello!");
    }
}

demoExecutionContext();
```

When the browser pauses at the `debugger` statement, look at the **Scope** panel (usually under the "Sources" tab). Inside the **Local** scope, you will clearly see:
- `message: undefined`
- `greet: ƒ greet()`

Even though execution pauses at `debugger`, JavaScript has already completed the creation phase for this function. That's why `message` and `greet` already appear in the Scope panel.

Many developers know that `console.log(message)` prints `undefined` instead of throwing an error. The common explanation is:

> "Because `var` and `function` declarations are hoisted."

But what does "hoisted" actually mean?

The word often feels like magic — as if JavaScript is quietly moving your code around behind your back. In reality, it's the result of something much less mysterious: how the JavaScript engine *prepares* your code before it ever runs a single line.

## JavaScript Doesn't Immediately Execute Your Code

When a JavaScript function runs (or when a file first loads), the engine creates something called an **Execution Context** — think of it as the environment your code is about to run in.

Before executing anything, the engine does a full pass over your code to set things up. This happens in two phases:

**1. The Memory Creation Phase** (sometimes called the "creation phase")
The engine scans through your code and, without running any of it, sets up memory for what it finds:
- Function declarations (like `function greet() { ... }`) are stored in memory *in full* — the entire function body is ready to go.
- Variables declared with `var` are also set aside in memory, but only as placeholders — initialized to `undefined`, not their actual value yet.
- Variables declared with `let` and `const` are also created during this phase, but they remain uninitialized until execution reaches their declaration. Accessing them before initialization throws a `ReferenceError`.

**2. The Execution Phase**
Only now does JavaScript run your code line by line, top to bottom, assigning real values and calling functions as it goes.

So when you write `console.log(message)` or call `greet()` before their actual lines of code, the engine already knows they exist in memory from the first phase. That's why you get `undefined` instead of a crash, and why the function successfully runs. 

It's not magic. It's a two-pass system, and you just caught it in between passes.

## A Helpful Visualization

If you want a mental model, think of it like this:

```text
Creation Phase
────────────────────────────

message  → undefined
greet    → function greet(){...}

↓

Execution Phase
────────────────────────────

console.log(message)   // undefined
greet()                // Hello!
message = "Hello"
```

## A Crucial Distinction

Worth noting: function hoisting only applies to function *declarations*. If you write it as a function expression or arrow function instead —

```javascript
greet(); // ❌ TypeError: greet is not a function

var greet = function() {
    console.log("Hello!");
};
```

— it breaks. Here, the variable is hoisted, not the function value. When you try to call it, the engine complains because `undefined` is not a function. The value only gets assigned when the engine reaches that line during the execution phase. 

This distinction trips up a lot of people, and honestly, it's one of the more satisfying "click" moments once it makes sense.

## The Bigger Picture

Once you understand execution contexts, you're already halfway to understanding:

- Hoisting
- Scope and block scope
- Lexical environments
- The scope chain
- Closures
- The `this` keyword
- The call stack
- Garbage collection

Without understanding execution contexts, these topics feel like a pile of separate rules you have to memorize one by one. With it, they start looking like different views of the same underlying machine.

## Curiosity Leads to Better Code

One of the things I enjoy most about JavaScript is that many of its "weird" behaviors stop being weird the moment you understand what the engine is doing internally.

Instead of asking:

> "Why is JavaScript behaving like this?"

the better question becomes:

> "What did the JavaScript engine already do *before* this line executed?"

That one question changes how you read JavaScript. You're no longer memorizing language quirks—you begin reasoning about what the engine is doing behind the scenes. Once that mental model clicks, many interview questions and debugging sessions become much less mysterious.
