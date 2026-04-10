function initQueue() {
  return {
    collection: []
  };
}

function print(queue) {
  console.log(queue.collection);
}

function enqueue(queue, element) {
  queue.collection.push(element);
}

function dequeue(queue) {
  if (isEmpty(queue)) return undefined;
  let firstElement = queue.collection.shift();
  return firstElement;
}

function front(queue) {
  let firstElement = queue.collection[0];
  return firstElement;
}

function size(queue) {
  return queue.collection.length;
}

function isEmpty(queue) {
  return queue.collection.length === 0;
}

const queue = initQueue();
console.log(`Adding elements`);
enqueue(queue, "Daphne");
enqueue(queue, "Rachel");
enqueue(queue, "Andrea");
print(queue);
console.log(`Queue size is ${size(queue)}`);
console.log(`In front of the queue is ${front(queue)}`);
console.log(`Is queue empty? ${isEmpty(queue) ? "Yes" : "No"}`);
console.log(`Removing ${dequeue(queue)} from the queue`);
console.log(`Queue size is now ${size(queue)}`);
print(queue);
