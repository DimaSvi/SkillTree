class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
    this.size = 0;
  }

  add(value) {
    const newNode = new Node(value);

    if (!this.root) {
      this.root = newNode;
      this.size++;
      return;
    }

    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          break;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          break;
        }
        current = current.right;
      }
    }
    this.size++;
  }

  contains(value) {
    let current = this.root;
    while (current) {
      if (value === current.value) return true;
      current = value < current.value ? current.left : current.right;
    }
    return false;
  }

  remove(value) {
    const removeNode = (node, value) => {
      if (!node) return null;

      if (value < node.value) {
        node.left = removeNode(node.left, value);
        return node;
      } else if (value > node.value) {
        node.right = removeNode(node.right, value);
        return node;
      } else {
    
        if (!node.left && !node.right) {
          this.size--;
          return null;
        }
        
        if (!node.left) {
          this.size--;
          return node.right;
        }
        if (!node.right) {
          this.size--;
          return node.left;
        }
       
        let minRight = node.right;
        while (minRight.left) {
          minRight = minRight.left;
        }
        node.value = minRight.value;
        node.right = removeNode(node.right, minRight.value);
        return node;
      }
    };

    this.root = removeNode(this.root, value);
  }

  printAll() {
    const result = [];
    const traverse = (node) => {
      if (!node) return;
      traverse(node.left);
      result.push(node.value);
      traverse(node.right);
    };
    traverse(this.root);
    return result;
  }

  getMax() {
    if (!this.root) return null;
    let current = this.root;
    while (current.right) {
      current = current.right;
    }
    return current.value;
  }

  getMin() {
    if (!this.root) return null;
    let current = this.root;
    while (current.left) {
      current = current.left;
    }
    return current.value;
  }

  count() {
    return this.size;
  }
}

const bst = new BinarySearchTree();

bst.add(10);
bst.add(5);
bst.add(15);
bst.add(3);
bst.add(7);

console.log("every element", bst.printAll());
console.log("min", bst.getMin());
console.log("max", bst.getMax());
console.log("count", bst.count());
console.log("have 7?", bst.contains(7));

bst.remove(5);
console.log("remove element", bst.printAll());
console.log("count", bst.count());
