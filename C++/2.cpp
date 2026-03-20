#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>

using namespace std;

class TreeOfSpace {
    int n, m;

    vector<string> nodes;
    unordered_map<string, int> nameToIndex;

    // Now store username instead of uid
    vector<string> locked_by;       
    vector<int> locked_desc_count;

public:
    int getParent(int i) {
        if (i == 0) return -1;
        return (i - 1) / m;
    }

    // ==============================
    // Initialization
    // ==============================
    TreeOfSpace(int n, int m, const vector<string>& arr) {
        this->n = n;
        this->m = m;
        nodes = arr;

        locked_by.assign(n, "");      // empty string means unlocked
        locked_desc_count.assign(n, 0);

        for (int i = 0; i < n; i++) {
            nameToIndex[arr[i]] = i;
        }
    }

    // ==============================
    // Lock
    // ==============================
    bool lock(string name, string user) {
        if (!nameToIndex.count(name)) return false;
        int idx = nameToIndex[name];

        if (locked_by[idx] != "" || locked_desc_count[idx] > 0)
            return false;

        int curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            if (locked_by[curr] != "")
                return false;
        }

        locked_by[idx] = user;

        curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            locked_desc_count[curr]++;
        }

        return true;
    }

    // ==============================
    // Unlock
    // ==============================
    bool unlock(string name, string user) {
        if (!nameToIndex.count(name)) return false;
        int idx = nameToIndex[name];

        if (locked_by[idx] != user)
            return false;

        locked_by[idx] = "";

        int curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            locked_desc_count[curr]--;
        }

        return true;
    }

    // ==============================
    // Upgrade
    // ==============================
    bool upgrade(string name, string user) {
        if (!nameToIndex.count(name)) return false;
        int idx = nameToIndex[name];

        if (locked_by[idx] != "" || locked_desc_count[idx] == 0)
            return false;

        int curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            if (locked_by[curr] != "")
                return false;
        }

        vector<int> targets;
        if (!validateDFS(idx, user, targets))
            return false;

        for (int t : targets) {
            unlockByIndex(t, user);
        }

        return lock(name, user);
    }

private:
    bool unlockByIndex(int idx, string user) {
        if (locked_by[idx] != user) return false;

        locked_by[idx] = "";
        int curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            locked_desc_count[curr]--;
        }
        return true;
    }

    bool validateDFS(int idx, string user, vector<int>& targets) {
        if (locked_by[idx] != "") {
            if (locked_by[idx] != user)
                return false;
            targets.push_back(idx);
        }

        if (locked_desc_count[idx] == 0)
            return true;

        for (int i = 1; i <= m; i++) {
            int child = idx * m + i;
            if (child < n) {
                if (!validateDFS(child, user, targets))
                    return false;
            }
        }

        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);

    int n, m, queries;
    cin >> n >> m >> queries;

    vector<string> arr(n);
    for (int i = 0; i < n; i++)
        cin >> arr[i];

    TreeOfSpace tree(n, m, arr);

    while (queries--) {
        int op;
        string name, user;
        cin >> op >> name >> user;

        bool res = false;

        if (op == 1)
            res = tree.lock(name, user);
        else if (op == 2)
            res = tree.unlock(name, user);
        else if (op == 3)
            res = tree.upgrade(name, user);

        cout << (res ? "true\n" : "false\n");
    }

    return 0;
}