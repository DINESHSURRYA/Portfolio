#include <bits/stdc++.h>
using namespace std;

class Node {
public:
    string name;
    Node* parent;
    vector<Node*> children;

    bool isLocked;
    int lockedBy;
    int lockedDescendantCount;

    Node(string n) {
        name = n;
        parent = NULL;
        isLocked = false;
        lockedBy = -1;
        lockedDescendantCount = 0;
    }
};

class LockingTree {
private:
    unordered_map<string, Node*> mp;

    bool hasLockedAncestor(Node* node) {
        Node* curr = node->parent;
        while (curr) {
            if (curr->isLocked) return true;
            curr = curr->parent;
        }
        return false;
    }

    void updateAncestorDescCount(Node* node, int delta) {
        Node* curr = node->parent;
        while (curr) {
            curr->lockedDescendantCount += delta;
            curr = curr->parent;
        }
    }

    bool collectLockedDescendants(Node* node, int id, vector<Node*>& lockedNodes) {
        if (node->isLocked) {
            if (node->lockedBy != id) return false;
            lockedNodes.push_back(node);
        }

        for (auto child : node->children) {
            if (!collectLockedDescendants(child, id, lockedNodes))
                return false;
        }
        return true;
    }

public:
    LockingTree(vector<string>& names, int m) {
        int n = names.size();

        for (int i = 0; i < n; i++)
            mp[names[i]] = new Node(names[i]);

        for (int i = 1; i < n; i++) {
            int parentIndex = (i - 1) / m;
            mp[names[i]]->parent = mp[names[parentIndex]];
            mp[names[parentIndex]]->children.push_back(mp[names[i]]);
        }
    }

    bool lock(string name, int id) {
        Node* node = mp[name];

        if (node->isLocked || node->lockedDescendantCount > 0 || hasLockedAncestor(node))
            return false;

        node->isLocked = true;
        node->lockedBy = id;
        updateAncestorDescCount(node, 1);

        return true;
    }

    bool unlock(string name, int id) {
        Node* node = mp[name];

        if (!node->isLocked || node->lockedBy != id)
            return false;

        node->isLocked = false;
        node->lockedBy = -1;
        updateAncestorDescCount(node, -1);

        return true;
    }

    bool upgrade(string name, int id) {
        Node* node = mp[name];

        if (node->isLocked || node->lockedDescendantCount == 0 || hasLockedAncestor(node))
            return false;

        vector<Node*> lockedNodes;
        if (!collectLockedDescendants(node, id, lockedNodes))
            return false;

        // Unlock all descendants
        for (auto ln : lockedNodes) {
            ln->isLocked = false;
            ln->lockedBy = -1;
            updateAncestorDescCount(ln, -1);
        }

        // Lock current node
        node->isLocked = true;
        node->lockedBy = id;
        updateAncestorDescCount(node, 1);

        return true;
    }
};

int main() {
    int n, m;
    cin >> n >> m;

    vector<string> names(n);
    for (int i = 0; i < n; i++)
        cin >> names[i];

    LockingTree tree(names, m);

    int q;
    cin >> q;

    while (q--) {
        int type, id;
        string name;
        cin >> type >> name >> id;

        bool result = false;

        if (type == 1)
            result = tree.lock(name, id);
        else if (type == 2)
            result = tree.unlock(name, id);
        else if (type == 3)
            result = tree.upgrade(name, id);

        cout << (result ? "true" : "false") << endl;
    }

    return 0;
}