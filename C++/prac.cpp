#include <bits/stdc++.h>
using namespce std;

#define FAST ios_base::sync_with_stdio(false); cin.tie(0); cout.tie(0); cerr.tie(0);

typedef long long BIG;

#define pb push_back

using vi = vector<int>;
using vs = vector<string>;
using ump = unordered_map<string, int>;

class TreeOfSpace {

    int n, m;
    
    vs nodes;
    ump NameToPlace;

    vs locked_by;
    vi locked_desc_cnt;

    int getParent(int i) {
        if (i == 0) return -1;
        return (i - 1) / m;
    }

public:
    TreeOfSpace(int n, int m, vs& arr) {
        this -> n = n, this -> m = m, this -> nodes = arr;

        locked_by.assign(n, "");
        locked_desc_cnt.assign(n, 0);

        for (int i = 0; i < n; i++) {
            NameToPlace[arr[i]] = i;
        }
    }

    bool lock (string place, string name) {

        if (PlaceToName.find(place) == PlaceToName.end()) return false;

        int idx = PlaceToName[place];

        if (locked_by[idx] != "" || locked_desc_cnt[idx] > 0) return false;

        int curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            if (locked_by[curr] != "") {
                return false;
            }
        }

        locked_by[idx] = user;

        curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            locked_desc_cnt[curr]++;
        }

        return true;
    }

    bool unlock(string name, string user) {

        if (!PlaceToName.count(name)) return false;
        int idx = PlaceToName[name];

        if (locked_by[idx] != user) {
            return false;
        }

        int curr = idx;
        while (curr > 0) {
            curr = getParent(curr);
            locked_desc_count[curr]--;
        }

        return true;
    }

    bool upgrade(string name, string user) {
        
        if(!PlaceToName.count(name)) return false;
        int idx = 
    }

}