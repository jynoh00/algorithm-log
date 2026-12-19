---
title: 우주 여행
platform: 구름
date: 2026-07-16
tags: [DP]
summary: 경우의 수를 BFS로 세려다 완전탐색이 되어버린 문제, 이전 계산 결과를 쓰는 구조면 DP를 먼저 떠올릴 것
---

N×M 크기의 맵에서 (1, 1)부터 (N, M)까지 이동한다. 주사위를 던져 나온 눈 `d`(1 ~ 6)만큼 `(x + d, y)` 또는 `(x, y + d)`로 이동할 수 있고, 맵 바깥으로는 나갈 수 없다.

- N, M은 최대 500이고, K개의 휴식 공간이 주어진다.

휴식 공간을 거치지 않고 목표 지점까지 가는 모든 경우의 수를 `10^9 + 7`로 나눈 나머지로 구하는 문제.

풀이 순서는 `solution.cpp` 하나다.

## BFS로 경우의 수 세기

처음에는 노드 사이를 이동하는 문제라고 생각해서 BFS를 떠올렸다. 큐에서 꺼낸 칸이 (N, M)이면 정답을 하나 늘리고, 아니면 주변 칸을 다시 큐에 넣는 방식이다.

그런데 러프하게만 생각해봐도 매번 주사위 눈은 6가지이고, 그 눈을 x 증가로 쓸지 y 증가로 쓸지 2가지가 더 갈린다. 도착점까지 가는 길을 하나하나 다 만들어보는 셈이라 경우의 수가 시간 제한을 아득히 넘어갔다.

BFS는 최단 거리를 구할 때 유용한 것이지, 이렇게 가능한 경우를 전부 세는 문제에서는 완전탐색과 다를 게 없었다.

## 이전 칸의 결과를 더하기

(1, 1)에서 (2, 3)을 거쳐 (10, 10)으로 간다고 하면, (2, 3)까지 오는 경우의 수는 (10, 10)이 어디든 상관없이 같다. 즉 어떤 칸에 도달하는 경우의 수는 **그 칸으로 한 번에 올 수 있는 칸들의 경우의 수를 더한 것**이다.

> `dp[x][y]` = (1, 1)에서 (x, y)까지 휴식 공간을 거치지 않고 오는 경우의 수

(x, y)로 올 수 있는 칸은 위쪽으로 1 ~ 6칸, 왼쪽으로 1 ~ 6칸 떨어진 12칸이다.

<figure class="fig"><svg viewBox="0 0 440 322" role="img" aria-label="dp[x][y]로 올 수 있는 12칸"><text class="t-sub" x="100" y="14" text-anchor="middle" dominant-baseline="central">y-6</text><text class="t-sub" x="300" y="14" text-anchor="middle" dominant-baseline="central">y-1</text><text class="t-sub" x="340" y="14" text-anchor="middle" dominant-baseline="central">y</text><text class="t-sub" x="73" y="45" text-anchor="end" dominant-baseline="central">x-6</text><rect class="cell" x="83" y="28" width="34" height="34" rx="9.5"/><rect class="cell" x="123" y="28" width="34" height="34" rx="9.5"/><rect class="cell" x="163" y="28" width="34" height="34" rx="9.5"/><rect class="cell" x="203" y="28" width="34" height="34" rx="9.5"/><rect class="cell" x="243" y="28" width="34" height="34" rx="9.5"/><rect class="cell" x="283" y="28" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="28" width="34" height="34" rx="9.5"/><text class="t-sub" x="73" y="85" text-anchor="end" dominant-baseline="central"></text><rect class="cell" x="83" y="68" width="34" height="34" rx="9.5"/><rect class="cell" x="123" y="68" width="34" height="34" rx="9.5"/><rect class="cell" x="163" y="68" width="34" height="34" rx="9.5"/><rect class="cell" x="203" y="68" width="34" height="34" rx="9.5"/><rect class="cell" x="243" y="68" width="34" height="34" rx="9.5"/><rect class="cell" x="283" y="68" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="68" width="34" height="34" rx="9.5"/><text class="t-sub" x="73" y="125" text-anchor="end" dominant-baseline="central"></text><rect class="cell" x="83" y="108" width="34" height="34" rx="9.5"/><rect class="cell" x="123" y="108" width="34" height="34" rx="9.5"/><rect class="cell" x="163" y="108" width="34" height="34" rx="9.5"/><rect class="cell" x="203" y="108" width="34" height="34" rx="9.5"/><rect class="cell" x="243" y="108" width="34" height="34" rx="9.5"/><rect class="cell" x="283" y="108" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="108" width="34" height="34" rx="9.5"/><text class="t-sub" x="73" y="165" text-anchor="end" dominant-baseline="central"></text><rect class="cell" x="83" y="148" width="34" height="34" rx="9.5"/><rect class="cell" x="123" y="148" width="34" height="34" rx="9.5"/><rect class="cell" x="163" y="148" width="34" height="34" rx="9.5"/><rect class="cell" x="203" y="148" width="34" height="34" rx="9.5"/><rect class="cell" x="243" y="148" width="34" height="34" rx="9.5"/><rect class="cell" x="283" y="148" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="148" width="34" height="34" rx="9.5"/><text class="t-sub" x="73" y="205" text-anchor="end" dominant-baseline="central"></text><rect class="cell" x="83" y="188" width="34" height="34" rx="9.5"/><rect class="cell" x="123" y="188" width="34" height="34" rx="9.5"/><rect class="cell" x="163" y="188" width="34" height="34" rx="9.5"/><rect class="cell" x="203" y="188" width="34" height="34" rx="9.5"/><rect class="cell" x="243" y="188" width="34" height="34" rx="9.5"/><rect class="cell" x="283" y="188" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="188" width="34" height="34" rx="9.5"/><text class="t-sub" x="73" y="245" text-anchor="end" dominant-baseline="central">x-1</text><rect class="cell" x="83" y="228" width="34" height="34" rx="9.5"/><rect class="cell" x="123" y="228" width="34" height="34" rx="9.5"/><rect class="cell" x="163" y="228" width="34" height="34" rx="9.5"/><rect class="cell" x="203" y="228" width="34" height="34" rx="9.5"/><rect class="cell" x="243" y="228" width="34" height="34" rx="9.5"/><rect class="cell" x="283" y="228" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="228" width="34" height="34" rx="9.5"/><text class="t-sub" x="73" y="285" text-anchor="end" dominant-baseline="central">x</text><rect class="cell-hl" x="83" y="268" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="123" y="268" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="163" y="268" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="203" y="268" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="243" y="268" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="283" y="268" width="34" height="34" rx="9.5"/><rect class="cell-hl" x="323" y="268" width="34" height="34" rx="9.5"/><rect class="fork" x="324" y="269" width="32" height="32" rx="9.5"/><text class="t-blue t-big" x="340" y="285" text-anchor="middle" dominant-baseline="central">x,y</text></svg><figcaption>(x, y)로 한 번에 올 수 있는 칸은 같은 열 위쪽 6칸과 같은 행 왼쪽 6칸이다. 맵 밖이거나 휴식 공간인 칸은 더하지 않는다.</figcaption></figure>

```
dp[x][y] = dp[x-1][y] + ... + dp[x-6][y]
         + dp[x][y-1] + ... + dp[x][y-6]
```

맵 바깥이거나 휴식 공간인 칸은 `nodeCheck`로 걸러서 더하지 않았고, 더할 때마다 `MOD`로 나눴다. 3×3 맵으로 손으로 확인해보면 다음처럼 채워진다.

<figure class="fig"><svg viewBox="0 0 440 192" role="img" aria-label="3×3 맵의 dp 값"><text class="t-sub" x="170" y="14" text-anchor="middle" dominant-baseline="central">1</text><text class="t-sub" x="220" y="14" text-anchor="middle" dominant-baseline="central">2</text><text class="t-sub" x="270" y="14" text-anchor="middle" dominant-baseline="central">3</text><text class="t-sub" x="138" y="50" text-anchor="end" dominant-baseline="central">1</text><rect class="cell" x="148" y="28" width="44" height="44" rx="12"/><text class="t t-big" x="170" y="50" text-anchor="middle" dominant-baseline="central">1</text><rect class="cell" x="198" y="28" width="44" height="44" rx="12"/><text class="t t-big" x="220" y="50" text-anchor="middle" dominant-baseline="central">1</text><rect class="cell-hl" x="248" y="28" width="44" height="44" rx="12"/><text class="t-blue t-big" x="270" y="50" text-anchor="middle" dominant-baseline="central">2</text><text class="t-sub" x="138" y="100" text-anchor="end" dominant-baseline="central">2</text><rect class="cell" x="148" y="78" width="44" height="44" rx="12"/><text class="t t-big" x="170" y="100" text-anchor="middle" dominant-baseline="central">1</text><rect class="cell" x="198" y="78" width="44" height="44" rx="12"/><text class="t t-big" x="220" y="100" text-anchor="middle" dominant-baseline="central">2</text><rect class="cell-hl" x="248" y="78" width="44" height="44" rx="12"/><text class="t-blue t-big" x="270" y="100" text-anchor="middle" dominant-baseline="central">5</text><text class="t-sub" x="138" y="150" text-anchor="end" dominant-baseline="central">3</text><rect class="cell-hl" x="148" y="128" width="44" height="44" rx="12"/><text class="t-blue t-big" x="170" y="150" text-anchor="middle" dominant-baseline="central">2</text><rect class="cell-hl" x="198" y="128" width="44" height="44" rx="12"/><text class="t-blue t-big" x="220" y="150" text-anchor="middle" dominant-baseline="central">5</text><rect class="cell-hl" x="248" y="128" width="44" height="44" rx="12"/><rect class="fork" x="249" y="129" width="42" height="42" rx="12"/><text class="t-blue t-big" x="270" y="150" text-anchor="middle" dominant-baseline="central">14</text></svg><figcaption>휴식 공간이 없는 3×3 맵. dp[3][3]은 위쪽 두 칸(2, 5)과 왼쪽 두 칸(2, 5)을 더한 14가 된다.</figcaption></figure>

(1, 1)부터 행 순서대로 채우면 되니 시간 복잡도는 `O(NM)`이고, N, M이 500이라 충분했다.

처음 접근이 틀렸던 건, 문제를 풀기 전에 조건으로 시간 복잡도를 계산하지 않고 시간에 쫓겨 급하게 풀었기 때문이다. 이전 계산 결과를 그대로 다시 쓰는 구조라면 DP를 적용할 수 있는지 먼저 고민해봐야겠다.

## 코드

<details open>
<summary>solution.cpp (최종)</summary>

```cpp
#include <iostream>

#define MAX 501
#define endl "\n"
#define MOD 1000000007

using namespace std;

int N, M, K;
int r, c;

int map[MAX][MAX];
int dp[MAX][MAX];

void input();
void solve();
void calc(int i, int j);
bool nodeCheck(int x, int y);


int main() {
    cin.tie(NULL);
    cout.tie(NULL);
    ios_base::sync_with_stdio(false);

    input();
    solve();

    return 0;
}

void input() {
    cin >> N >> M >> K;
    for (int i = 0; i < K; i++) {
        cin >> r >> c;
        map[r][c] = 1; // 휴식 공간
    }
}

void solve() {
    dp[1][1] = 1;

    for (int i = 1; i <= N; i++) {
        for (int j = 1; j <= M; j++) {
            calc(i, j);
        }
    }

    cout << dp[N][M] << endl;
}

void calc(int i, int j) {
    int ans = 0;

    for (int d = 1; d <= 6; d++) {
        if (nodeCheck(i - d, j)) {
            dp[i][j] += (dp[i - d][j]) % MOD;
            dp[i][j] = dp[i][j] % MOD;
        }
    }

    for (int d = 1; d <= 6; d++) {
        if (nodeCheck(i, j - d)) {
            dp[i][j] += (dp[i][j - d]) % MOD;
            dp[i][j] = dp[i][j] % MOD;
        }
    }


}

bool nodeCheck(int x, int y) {
    if (x < 1 || x > N || y < 1 || y > M) return false;
    if (map[x][y] == 1) return false;

    return true;
}
```

</details>
