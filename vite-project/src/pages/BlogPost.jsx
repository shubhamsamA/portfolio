import { useParams, Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { useEffect, useRef } from "react";

// Mock data - In a real app, fetch this from an API using the ID
const postsData = {
  "1": {
    id: 1,
    title: "Stop Unnecessary Re-renders in React: Let's Understand React.memo vs useCallback vs useMemo",
    date: "December 14, 2026",
    excerpt: "I know if you're working with React, then you've heard of memo, useCallback and useMemo. These are also among interviewers' favourite React topics. Let's understand these concepts in a simple and easy way so you will never forget them again.",
    content: `
      <p>Hello,</p>

      <p>I know if you're working with React, then you've heard of <code>memo</code>, <code>useCallback</code> and <code>useMemo</code>. These are also among interviewers' favourite React topics. You may find these concepts difficult to understand because you don't use them frequently in the early stage of your development career. So, let's understand this concept in a simple and easy way so you will never forget them again.</p>

      <h2>React.memo</h2>
      <p><code>React.memo</code> is a Higher-Order Component (HOC — in React, a function that takes a component and returns a new enhanced component) that is used to optimize a component by allowing React to skip unnecessary re-renders when its props remain unchanged. As you know, in React, whenever the state of a parent component changes, all its child components get re-rendered too alongside that parent component, even if their props haven't changed.</p>

      <h3>Let's Visualize This With an Example</h3>
      <pre><code class="language-jsx">import { useState } from "react";

const Parent = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(prev => prev + 1);
  };

  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Parent - {parent}&lt;/p&gt;
      &lt;button onClick={updateParent}&gt;Update Parent&lt;/button&gt;
      &lt;Child1 value={child1} /&gt;
      &lt;Child2 value={child2} /&gt;
    &lt;/&gt;
  );
};

const Child1 = ({ value }) => {
  console.log("Child 1 re-rendered");

  return (
    &lt;p&gt;Child 1 - {value}&lt;/p&gt;
  );
};

const Child2 = ({ value }) => {
  console.log("Child 2 re-rendered");

  return (
    &lt;p&gt;Child 2 - {value}&lt;/p&gt;
  );
};</code></pre>

      <p>Run the above code in React compiler.</p>

      <p>Now let's understand what's happening here. When you click the "Update Parent" button, the state of the parent component changes. Open your browser console, and you'll notice the following three logs:</p>
      <pre><code class="language-text">Parent re-rendered
Child 1 re-rendered
Child 2 re-rendered</code></pre>

      <p>Note: If React Strict Mode is enabled in development, you may see additional console logs (double renders). But wait — we only updated the state of the parent component. We didn't change the value passed to Child1 or Child2. But the child components still get re-rendered.</p>

      <p>Now, let's try one more thing and change child1 and child2 states as well:</p>
      <pre><code class="language-jsx">import { useState } from "react";

const Parent = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(prev => prev + 1);
  };

  const updateChild1 = () => {
    setChild1(prev => prev + 1);
  };

  const updateChild2 = () => {
    setChild2(prev => prev + 1);
  };

  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Parent - {parent}&lt;/p&gt;
      &lt;button onClick={updateParent}&gt;Update Parent&lt;/button&gt;
      &lt;button onClick={updateChild1}&gt;Update Child 1&lt;/button&gt;
      &lt;button onClick={updateChild2}&gt;Update Child 2&lt;/button&gt;
      &lt;Child1 value={child1} /&gt;
      &lt;Child2 value={child2} /&gt;
    &lt;/&gt;
  );
};

const Child1 = ({ value }) => {
  console.log("Child 1 re-rendered");

  return (
    &lt;p&gt;Child 1 - {value}&lt;/p&gt;
  );
};

const Child2 = ({ value }) => {
  console.log("Child 2 re-rendered");

  return (
    &lt;p&gt;Child 2 - {value}&lt;/p&gt;
  );
};</code></pre>

      <p>Now, let's try changing the values of child1 and child2 by clicking their respective buttons. When you click the "Update Child 1" button, you'll notice the following logs:</p>
      <pre><code class="language-text">Parent re-rendered
Child 1 re-rendered
Child 2 re-rendered</code></pre>

      <p>Wait, why is Child2 re-rendering when we only changed the value passed to Child1? The same thing happens when you click the "Update Child 2" button. Even though the props of Child1 remain unchanged, it still re-renders. This happens because both states are managed inside the parent component. Updating either state causes the parent component to re-render, which, by default, also causes its child components to re-render. Now, imagine a large React application with hundreds of components. These unnecessary re-renders could become a performance issue, especially when components perform expensive operations.</p>

      <p>Can we prevent these unnecessary re-renders? This is where <code>React.memo</code> comes into play. Let's try using <code>memo</code> (React.memo) and see what happens. Let's wrap both child components with <code>memo</code> to tell React: "Hey, if the props of this component haven't changed, you can skip re-rendering it."</p>

      <p>Note: We don't need to change the entire code. We just need to wrap our child components with React.memo.</p>
      <pre><code class="language-jsx">import { useState } from "react";

const Parent = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(prev => prev + 1);
  };

  const updateChild1 = () => {
    setChild1(prev => prev + 1);
  };

  const updateChild2 = () => {
    setChild2(prev => prev + 1);
  };
  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Parent - {parent}&lt;/p&gt;
      &lt;button onClick={updateParent}&gt;Update Parent&lt;/button&gt;
      &lt;button onClick={updateChild1}&gt;Update Child 1&lt;/button&gt;
      &lt;button onClick={updateChild2}&gt;Update Child 2&lt;/button&gt;
      &lt;Child1 value={child1} /&gt;
      &lt;Child2 value={child2} /&gt;
    &lt;/&gt;
  );
};

const Child1 = React.memo(({ value }) => {
  console.log("Child 1 re-rendered");

  return (
    &lt;p&gt;Child 1 - {value}&lt;/p&gt;
  );
});

const Child2 = React.memo(({ value }) => {
  console.log("Child 2 re-rendered");

  return (
    &lt;p&gt;Child 2 - {value}&lt;/p&gt;
  );
});</code></pre>

      <p>Note: You can also use <code>memo</code> directly instead of <code>React.memo</code> by importing it from the React library.</p>

      <p>Now, let's click on buttons one by one and observe what happens in the console. When we click the "Update Parent" button, you'll notice that only the parent component re-renders. Neither Child1 nor Child2 re-renders because their props remain unchanged. Similarly, when we click the "Update Child 1" button, only parent and Child1 component re-render because only parent and Child1 components have child1 state. Same thing happens when we click the "Update Child 2" button. Only the parent component and Child2 re-render. And that's the beauty of memo! We have successfully reduced unnecessary re-renders that are not required without changing the functionality of our application.</p>

      <p>So, what exactly does memo do? <code>memo</code> memoizes a component and allows React to compare its previous props with its new props. If the props remain unchanged, React can skip re-rendering that component and reuse its previously rendered result. If any prop changes, the component re-renders. However, remember that memo is a performance optimization, not a guarantee that a component will never re-render. A memoized component can still re-render when its own state or the context it consumes changes. Pretty simple, right?</p>

      <h2>useCallback</h2>
      <p><code>useCallback</code> is a React Hook that memoizes a function reference between re-renders. Sounds too theoretical, right? Let's understand this concept in an easy and simple way.</p>

      <p>Now that we understand how memo works, you might be thinking that we can simply wrap our components with memo and avoid unnecessary re-renders. But is it really that simple? What if, instead of passing just a number or a string as a prop, we pass a function to our child component? Will memo still prevent unnecessary re-renders? Let's find out by making a small change to our previous example:</p>
      <pre><code class="language-jsx">import { useState, memo } from "react";

const Parent = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(prev => prev + 1);
  };

  const updateChild1 = () => {
    setChild1(prev => prev + 1);
  };

  const updateChild2 = () => {
    setChild2(prev => prev + 1);
  };

  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Parent - {parent}&lt;/p&gt;
      &lt;button onClick={updateParent}&gt;
        Update Parent
      &lt;/button&gt;

      &lt;Child1 value={child1} updateValue={updateChild1} /&gt;
      &lt;Child2 value={child2} updateValue={updateChild2} /&gt;
    &lt;/&gt;
  );
};

const Child1 = memo(({ value, updateValue }) => {
  console.log("Child 1 re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Child 1 - {value}&lt;/p&gt;
      &lt;button onClick={updateValue}&gt;Update Child 1&lt;/button&gt;
    &lt;/&gt;
  );
});

const Child2 = memo(({ value, updateValue }) => {
  console.log("Child 2 re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Child 2 - {value}&lt;/p&gt;
      &lt;button onClick={updateValue}&gt;Update Child 2&lt;/button&gt;
    &lt;/&gt;
  );
});

export default Parent;</code></pre>

      <p>As you see, nothing much changed in the above code. We have simply passed the function as props to our child components and moved update buttons inside their respective components. But now when we update any values, all three components start re-rendering again even though we are still using memo. Try running the above code in your React compiler and observe the console by yourself.</p>

      <p>You'll notice the following logs:</p>
      <pre><code class="language-text">Parent re-rendered
Child 1 re-rendered
Child 2 re-rendered</code></pre>

      <p>Wait! Didn't we already prevent these unnecessary re-renders using memo? Why is it happening again after using memo also? The answer lies in how JavaScript handles functions. Because we have passed <code>updateValue</code> props to the components and <code>updateValue</code> is a function. That's the limitation of memo — it only memoizes the value, not functions and objects.</p>

      <p>So why can't memo memoize functions and objects? Because in JavaScript, functions are also objects and in JavaScript objects are of reference type which means it creates a new reference every time in the memory on every update. Whenever our parent component re-renders, the functions <code>updateChild1</code> and <code>updateChild2</code> are recreated with new references. That's why memo can't memoize it because memo thinks it is a new value and it re-renders the component. Even though logic inside these functions remains the same, their references are different. This is where "useCallback" comes into play.</p>

      <p>Think of <code>useCallback</code> as saying, "Hey, give me a function, and I'll remember its reference." Even if you create a new function on every re-render, I'll return the previously cached function as long as its dependencies haven't changed. Sounds interesting, right? Let's see how it works in our previous example.</p>
      <pre><code class="language-jsx">import { useState, memo, useCallback } from "react";

const Parent = () => {
  const [parent, setParent] = useState(0);
  const [child1, setChild1] = useState(0);
  const [child2, setChild2] = useState(0);

  const updateParent = () => {
    setParent(prev => prev + 1);
  };

  const updateChild1 = useCallback(() => {
    setChild1(child1 + 1);
  }, [child1]);

  const updateChild2 = useCallback(() => {
    setChild2(child2 + 1);
  }, [child2]);

  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Parent - {parent}&lt;/p&gt;

      &lt;button onClick={updateParent}&gt;
        Update Parent
      &lt;/button&gt;

      &lt;Child1 value={child1} updateValue={updateChild1} /&gt;
      &lt;Child2 value={child2} updateValue={updateChild2} /&gt;
    &lt;/&gt;
  );
};

const Child1 = memo(({ value, updateValue }) => {
  console.log("Child 1 re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Child 1 - {value}&lt;/p&gt;
      &lt;button onClick={updateValue}&gt;Update Child 1&lt;/button&gt;
    &lt;/&gt;
  );
});

const Child2 = memo(({ value, updateValue }) => {
  console.log("Child 2 re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Child 2 - {value}&lt;/p&gt;
      &lt;button onClick={updateValue}&gt;Update Child 2&lt;/button&gt;
    &lt;/&gt;
  );
});

export default Parent;</code></pre>

      <p>As you see, <code>useCallback</code> takes 2 parameters: first the function whose reference you want to memoize, and second a dependency array. The dependency array behaves similarly to the dependency array of <code>useEffect</code>. As long as the dependencies remain unchanged, <code>useCallback</code> returns the previously cached function reference. If any dependency changes, it returns the new function reference. In our example, we have added <code>child1</code> to the dependency array of <code>updateChild1</code> and <code>child2</code> to the dependency array of <code>updateChild2</code> because these functions directly depend on their respective state values.</p>

      <p>Now, let's run the above code and click the buttons one by one. When we click the "Update Parent" button, neither child1 nor child2 changes. Therefore, <code>useCallback</code> returns the previously cached function references. Since the props of both child components remain unchanged, memo allows React to skip their re-renders. Similarly, when we click the "Update Child 1" button, the value of child1 changes. Since child1 is a dependency of <code>updateChild1</code>, React returns a new function reference. However, the value and function reference passed to Child2 remain unchanged. As a result, only the parent component and Child1 re-render. The same thing happens when we click the "Update Child 2" button. And that's the beauty of combining memo with useCallback! We have once again successfully prevented unnecessary re-renders.</p>

      <p>Note:</p>
      <table className="w-full border-collapse my-8">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Dependency array</th>
            <th className="border border-gray-300 px-4 py-2 text-left font-bold">Behaviour</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-2 font-mono">[]</td>
            <td className="border border-gray-300 px-4 py-2">Reuses the cached function reference across re-renders.</td>
          </tr>
          <tr className="bg-gray-50">
            <td className="border border-gray-300 px-4 py-2 font-mono">[child1]</td>
            <td className="border border-gray-300 px-4 py-2">Returns a new function reference when child1 changes.</td>
          </tr>
          <tr>
            <td className="border border-gray-300 px-4 py-2 font-mono">[child1, child2]</td>
            <td className="border border-gray-300 px-4 py-2">Returns a new function reference when either dependency changes.</td>
          </tr>
          <tr className="bg-gray-50">
            <td className="border border-gray-300 px-4 py-2 font-mono">No dependency array</td>
            <td className="border border-gray-300 px-4 py-2">Returns a new function on every render.</td>
          </tr>
        </tbody>
      </table>

      <h2>useMemo</h2>
      <p>So far, we have seen how <code>memo</code> helps us avoid unnecessary component re-renders and how <code>useCallback</code> helps us to maintain stable function references. But remember, functions are not the only reference type in JavaScript. Objects and arrays are reference types too.</p>

      <p>So, what if we pass an object or an array as prop instead of a function? Can we use <code>useCallback</code> to maintain their references as well? Well, not directly. <code>useCallback</code> memoizes the function reference, not the value returned by that function. But what if we want to memoize the returned value itself?</p>

      <p>Now, imagine we have a component that performs an expensive calculation, such as sorting a large array, filtering thousands of records, or processing complex data before passing it to a child component. Whenever our parent component re-renders, the calculation executes again even when its input hasn't changed. And if that calculation returns an object or an array, it may also create a new reference, causing unnecessary child component re-renders.</p>

      <p>Now, we have two problems:</p>
      <ul className="list-disc list-inside space-y-2 my-4">
        <li>Unnecessary expensive calculations.</li>
        <li>Unnecessary child component re-renders due to new array references.</li>
      </ul>

      <p>Do we really need to calculate the same result again and again? What if we could solve both problems using a single hook? This is where <code>useMemo</code> comes into play. <code>useMemo</code> is a React Hook that allows us to cache the result of a calculation between re-renders. It is particularly useful for avoiding expensive recalculations and maintaining stable object or array references.</p>

      <p>Sounds interesting, right? Let's understand it with another simple example.</p>
      <pre><code class="language-jsx">import { useState, memo } from "react";

const Parent = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([1, 2, 3, 4, 5]);

  const sortedItems = [...items].sort((a, b) => b - a);

  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Count - {count}&lt;/p&gt;

      &lt;button onClick={() => setCount(c => c + 1)}&gt;
        Increment Count
      &lt;/button&gt;

      &lt;button onClick={() => setItems(prev => [...prev, prev.length + 1])}&gt;
        Add Item
      &lt;/button&gt;

      &lt;ExpensiveList items={sortedItems} /&gt;
    &lt;/&gt;
  );
};

const ExpensiveList = memo(({ items }) => {
  console.log("ExpensiveList rendered");

  return (
    &lt;ul&gt;
      {items.map(i => &lt;li key={i}&gt;{i}&lt;/li&gt;)}
    &lt;/ul&gt;
  );
});

export default Parent;</code></pre>

      <p>In the above example, we have two states: <code>count</code> and <code>items</code>. We are sorting the items array in descending order and passing the sorted array as a prop to our memoized child component, <code>ExpensiveList</code>.</p>

      <p>Now, try running the above code and click the "Increment Count" button. You'll notice the following logs in your console:</p>
      <pre><code class="language-text">Parent re-rendered
ExpensiveList rendered</code></pre>

      <p>But wait! We only updated the <code>count</code> state. We didn't make any changes to our <code>items</code> array. Then why are we sorting the same array again? And why is our child component re-rendering even though we are using memo? The problem is that whenever our parent component re-renders, the sorting operation executes again and creates a new array with a new reference. Even though the contents of the sorted array remain exactly the same, its reference is different. React considers the new array reference a changed prop and re-renders the child component.</p>

      <p>So, what if we could remember the sorted array and only perform the sorting operation when the original items array changes? This is where <code>useMemo</code> comes into play.</p>
      <pre><code class="language-jsx">import { useState, memo, useMemo } from "react";

const Parent = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([1, 2, 3, 4, 5]);

  const sortedItems = useMemo(() => {
    console.log("Sorting...");
    return [...items].sort((a, b) => b - a);
  }, [items]);

  console.log("Parent re-rendered");

  return (
    &lt;&gt;
      &lt;p&gt;Count - {count}&lt;/p&gt;

      &lt;button onClick={() => setCount(c => c + 1)}&gt;
        Increment Count
      &lt;/button&gt;

      &lt;button onClick={() => setItems(prev => [...prev, prev.length + 1])}&gt;
        Add Item
      &lt;/button&gt;

      &lt;ExpensiveList items={sortedItems} /&gt;
    &lt;/&gt;
  );
};

const ExpensiveList = memo(({ items }) => {
  console.log("ExpensiveList rendered");

  return (
    &lt;ul&gt;
      {items.map(i => &lt;li key={i}&gt;{i}&lt;/li&gt;)}
    &lt;/ul&gt;
  );
});

export default Parent;</code></pre>

      <p>Think of <code>useMemo</code> as saying, "Hey, give me a calculation, and I'll remember its result. Even if your component re-renders multiple times, I'll return the previously cached result as long as its dependencies haven't changed." As you can see, just like <code>useCallback</code>, <code>useMemo</code> also takes two parameters:</p>
      <ul className="list-disc list-inside space-y-2 my-4">
        <li>A function whose returned value you want to memoize.</li>
        <li>A dependency array.</li>
      </ul>

      <p>In our example, we have added <code>items</code> to the dependency array because our sorting operation depends on it. Now, run the above code and click the "Increment Count" button again. This time, you'll notice only one log in your console:</p>
      <pre><code class="language-text">Parent re-rendered</code></pre>

      <p>Since the <code>items</code> array hasn't changed, <code>useMemo</code> returns the previously cached sorted array without performing the sorting operation again. And because the sorted array reference remains unchanged, memo allows React to skip re-rendering the child component. However, when we click the "Add Item" button, the <code>items</code> array changes. React executes the sorting operation again, caches the new sorted array, and passes it to the child component. Since the child component receives a new array reference, it re-renders. So, with just one hook, we have avoided both unnecessary calculations and unnecessary component re-renders. Pretty interesting, right?</p>

      <p>And that's it! We have now understood how <code>React.memo</code>, <code>useCallback</code>, and <code>useMemo</code> work and how they help us optimize our React applications.</p>

      <h2>A Simple Trick to Remember</h2>
      <ul className="list-disc list-inside space-y-2 my-4">
        <li><code>memo</code> — Remember the component.</li>
        <li><code>useCallback</code> — Remember the function.</li>
        <li><code>useMemo</code> — Remember the result.</li>
      </ul>

      <p>But does that mean we should start using these optimization techniques everywhere in our React applications? Absolutely not! Memoization also comes with its own cost, such as storing cached values and comparing dependencies. Using it unnecessarily can increase code complexity without providing any meaningful performance improvement. Remember, not every re-render is a bad re-render. Re-rendering is a natural part of how React works. Our goal is not to stop every re-render but to avoid unnecessary work that affects application performance. I hope this blog helped you understand not just what <code>React.memo</code>, <code>useCallback</code>, and <code>useMemo</code> are, but also why, when, and how to use them.</p>
    `
  }
};

export default function BlogPost() {
  const { id } = useParams();
  const post = postsData[id];
  const contentRef = useRef(null);

  useEffect(() => {
    if (!contentRef.current) return;
    
    const paragraphs = contentRef.current.querySelectorAll('p');
    paragraphs.forEach(p => {
      const text = p.textContent?.trim() || '';
      // Check if paragraph starts with "Note:" or "NOTE:" or "Note" (standalone)
      if (text.match(/^Note:?/i) || text.match(/^NOTE:?/i)) {
        p.classList.add('blog-note');
      }
    });
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center p-6">
        <div className="text-center">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-gray-700 hover:text-black mb-8 transition-colors group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>
          <h1 className="text-4xl font-bold text-black mb-4">404</h1>
          <p className="text-black">Post not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-6 md:p-20">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-gray-700 hover:text-black mb-8 transition-colors group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        {/* Article */}
        <article>
          <header className="mb-10">
            <time className="text-sm text-gray-500 font-mono">{post.date}</time>
            <h1 className="text-4xl md:text-5xl font-extrabold mt-3 mb-6 text-black">
              {post.title}
            </h1>
          </header>

          <div 
            ref={contentRef}
            className="prose max-w-none text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  );
}