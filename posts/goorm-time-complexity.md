---
title: 시간 복잡도
platform: 구름
date: 2026-07-16
tags: [수학]
summary: N!의 끝자리 0을 일의 자리 곱셈으로 쫓다가 오래 헤맨 문제, 곱셈이 나오면 소인수 분해 관점에서 볼 것
---

N이 주어질 때 `N!`의 가장 뒤에 붙는 연속된 0의 개수를 구하는 문제.

- 1 ≤ N ≤ 10^9, 시간 제한 1초

풀이 순서는 다음과 같다.

일의 자리 곱(코드 없음) → `solution2.cpp` → `solution2-2.cpp`

## 일의 자리끼리 곱하기

`6!`을 앞에서부터 곱해보면 `1×2 = 2, 2×3 = 6, 6×4 = 24, 24×5 = 120, 120×6 = 720`이다. 한 번 뒤에 붙은 0은 이후 어떤 수가 곱해져도 사라지지 않는다.

그래서 처음에는 "이전 결과의 0이 아닌 가장 작은 자리 수 × 이번 수"를 계산하고, 그 결과가 10의 배수면 카운트를 늘리는 방식으로 풀었다. 숫자가 커지는 걸 막으려고 일의 자리만 들고 가는 것이다.

```
4 × 5  = 20  ... 2 -> 1
8 × 10 = 80  ... 8 -> 2
8 × 15 = 120 ... 2 -> 3
```

그런데 이전 측정 수가 4이고 이번 수가 25면 결과가 100이라 0이 두 번 늘어나야 했다. 이건 결과를 10으로 나눠지는 동안 계속 나누는 방식으로 고쳤다.

하지만 이 방식은 근본적으로 이전에 남아 있던 2나 5를 고려하지 못했다.

<figure class="fig"><svg viewBox="0 0 440 116" role="img" aria-label="124!에 125를 곱할 때의 반례"><rect class="cell-hl" x="44" y="4" width="64" height="44" rx="12"/><text class="t-blue t-big" x="76" y="26" text-anchor="middle" dominant-baseline="central">…2</text><rect class="cell" x="116" y="4" width="64" height="44" rx="12"/><text class="t t-big" x="148" y="26" text-anchor="middle" dominant-baseline="central">×</text><rect class="cell-hl" x="188" y="4" width="64" height="44" rx="12"/><text class="t-blue t-big" x="220" y="26" text-anchor="middle" dominant-baseline="central">125</text><rect class="cell" x="260" y="4" width="64" height="44" rx="12"/><text class="t t-big" x="292" y="26" text-anchor="middle" dominant-baseline="central">=</text><rect class="cell" x="332" y="4" width="64" height="44" rx="12"/><text class="t t-big" x="364" y="26" text-anchor="middle" dominant-baseline="central">…500</text><text class="t-sub" x="220" y="78" text-anchor="middle" dominant-baseline="central">일의 자리 방식: 0 두 개</text><text class="t-blue" x="220" y="102" text-anchor="middle" dominant-baseline="central">실제: 남아 있던 2까지 짝지어 0 세 개</text></svg><figcaption>124!에 125를 곱하는 순간. 일의 자리만 들고 가면 앞에 남아 있던 2를 잃어버려서 0의 개수를 덜 센다.</figcaption></figure>

## 2와 5의 쌍 세기

다시 생각해보니 0이 붙는 건 10이 곱해질 때고, 10은 소인수로 쪼개면 `2 × 5`다. 결국 **팩토리얼 안에 들어 있는 2와 5의 개수를 세서 만들어지는 쌍의 개수**가 답이었다.

`solution2.cpp`에서는 2부터 N까지 각 수를 2와 5로 나눠지는 만큼 나누면서 개수를 세고, `min(2의 개수, 5의 개수)`를 반환했다. 시간 복잡도는 `O(N)`이다.

## 5만 세기

그 다음 `solution2-2.cpp`에서는 5의 개수만 셌다. 5의 개수는 항상 2의 개수보다 같거나 작기 때문에 쌍의 개수는 5의 개수와 같다.

> 0의 개수 = N!에 들어 있는 소인수 5의 개수

5의 배수마다 5가 하나씩, 25의 배수는 하나 더, 125의 배수는 또 하나 더 들어 있다.

```
count = N/5 + N/25 + N/125 + ...
```

<figure class="fig"><svg viewBox="0 0 440 272" role="img" aria-label="1부터 25까지 중 5가 들어 있는 수"><rect class="cell" x="108" y="4" width="40" height="40" rx="11.2"/><text class="t t-big" x="128" y="24" text-anchor="middle" dominant-baseline="central">1</text><rect class="cell" x="154" y="4" width="40" height="40" rx="11.2"/><text class="t t-big" x="174" y="24" text-anchor="middle" dominant-baseline="central">2</text><rect class="cell" x="200" y="4" width="40" height="40" rx="11.2"/><text class="t t-big" x="220" y="24" text-anchor="middle" dominant-baseline="central">3</text><rect class="cell" x="246" y="4" width="40" height="40" rx="11.2"/><text class="t t-big" x="266" y="24" text-anchor="middle" dominant-baseline="central">4</text><rect class="cell-hl" x="292" y="4" width="40" height="40" rx="11.2"/><text class="t-blue t-big" x="312" y="24" text-anchor="middle" dominant-baseline="central">5</text><rect class="cell" x="108" y="50" width="40" height="40" rx="11.2"/><text class="t t-big" x="128" y="70" text-anchor="middle" dominant-baseline="central">6</text><rect class="cell" x="154" y="50" width="40" height="40" rx="11.2"/><text class="t t-big" x="174" y="70" text-anchor="middle" dominant-baseline="central">7</text><rect class="cell" x="200" y="50" width="40" height="40" rx="11.2"/><text class="t t-big" x="220" y="70" text-anchor="middle" dominant-baseline="central">8</text><rect class="cell" x="246" y="50" width="40" height="40" rx="11.2"/><text class="t t-big" x="266" y="70" text-anchor="middle" dominant-baseline="central">9</text><rect class="cell-hl" x="292" y="50" width="40" height="40" rx="11.2"/><text class="t-blue t-big" x="312" y="70" text-anchor="middle" dominant-baseline="central">10</text><rect class="cell" x="108" y="96" width="40" height="40" rx="11.2"/><text class="t t-big" x="128" y="116" text-anchor="middle" dominant-baseline="central">11</text><rect class="cell" x="154" y="96" width="40" height="40" rx="11.2"/><text class="t t-big" x="174" y="116" text-anchor="middle" dominant-baseline="central">12</text><rect class="cell" x="200" y="96" width="40" height="40" rx="11.2"/><text class="t t-big" x="220" y="116" text-anchor="middle" dominant-baseline="central">13</text><rect class="cell" x="246" y="96" width="40" height="40" rx="11.2"/><text class="t t-big" x="266" y="116" text-anchor="middle" dominant-baseline="central">14</text><rect class="cell-hl" x="292" y="96" width="40" height="40" rx="11.2"/><text class="t-blue t-big" x="312" y="116" text-anchor="middle" dominant-baseline="central">15</text><rect class="cell" x="108" y="142" width="40" height="40" rx="11.2"/><text class="t t-big" x="128" y="162" text-anchor="middle" dominant-baseline="central">16</text><rect class="cell" x="154" y="142" width="40" height="40" rx="11.2"/><text class="t t-big" x="174" y="162" text-anchor="middle" dominant-baseline="central">17</text><rect class="cell" x="200" y="142" width="40" height="40" rx="11.2"/><text class="t t-big" x="220" y="162" text-anchor="middle" dominant-baseline="central">18</text><rect class="cell" x="246" y="142" width="40" height="40" rx="11.2"/><text class="t t-big" x="266" y="162" text-anchor="middle" dominant-baseline="central">19</text><rect class="cell-hl" x="292" y="142" width="40" height="40" rx="11.2"/><text class="t-blue t-big" x="312" y="162" text-anchor="middle" dominant-baseline="central">20</text><rect class="cell" x="108" y="188" width="40" height="40" rx="11.2"/><text class="t t-big" x="128" y="208" text-anchor="middle" dominant-baseline="central">21</text><rect class="cell" x="154" y="188" width="40" height="40" rx="11.2"/><text class="t t-big" x="174" y="208" text-anchor="middle" dominant-baseline="central">22</text><rect class="cell" x="200" y="188" width="40" height="40" rx="11.2"/><text class="t t-big" x="220" y="208" text-anchor="middle" dominant-baseline="central">23</text><rect class="cell" x="246" y="188" width="40" height="40" rx="11.2"/><text class="t t-big" x="266" y="208" text-anchor="middle" dominant-baseline="central">24</text><rect class="cell-hl" x="292" y="188" width="40" height="40" rx="11.2"/><rect class="fork" x="293" y="189" width="38" height="38" rx="11.2"/><text class="t-blue t-big" x="312" y="208" text-anchor="middle" dominant-baseline="central">25</text><text class="t-blue" x="220" y="258" text-anchor="middle" dominant-baseline="central">25/5 + 25/25 = 6 → 0이 6개</text></svg><figcaption>N = 25일 때. 5의 배수 다섯 개에 5가 하나씩 있고, 25에는 하나가 더 있다.</figcaption></figure>

코드에서는 `5^k`를 직접 만들지 않고 N을 5로 계속 나누면서 몫을 더했다. 거듭제곱 값이 int 범위를 넘을 걱정이 없고 코드도 단순해진다. 반복 횟수는 `log5 N`번이다.

첫 단추를 잘못 끼워서 로직을 생각하는 데 아주 오랜 시간이 걸렸다. 조건문이 많아지니 괄호 검사하는 데도 시간이 들었다. 숫자 문제에서 곱셈 이야기가 나오면 소인수 분해 관점에서 먼저 생각해봐야겠다.

## 코드

<details open>
<summary>solution2-2.cpp (최종)</summary>

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

#define endl "\n"

using namespace std;

int N;

void input();
int solve();

int main() {
    cin.tie(NULL);
    cout.tie(NULL);
    ios_base::sync_with_stdio(false);

    input();
    cout << solve();

    return 0;
}

void input() {
    cin >> N;
}

// 5의 개수는 항상 2의 개수와 같거나 보다 작다.
// 반복해서 나누는 방식을 통해 거듭제곱 값의 정수 오버플로우를 피하고 코드가 단순해진다.
int solve() {
    int count = 0;
    while (N) { // N이 0이 될 때까지
        N /= 5;
        count += N;
    }

    return count;
}
```

</details>

<details>
<summary>solution2.cpp</summary>

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

#define endl "\n"

using namespace std;

int N;
pair<int, int> p = make_pair(0, 0); // p.first -> 2의 개수, p.second -> 5의 개수

void input();
int solve();

int main() {
    cin.tie(NULL);
    cout.tie(NULL);
    ios_base::sync_with_stdio(false);

    input();
    cout << solve();

    return 0;
}

void input() {
    cin >> N;
}

int solve() {
    if (N == 1) return 0;

    for (int i = 2; i <= N; i++) {
        int tmp_i = i;

        while (true) {
            if (tmp_i % 2 == 0) {
                p.first++;
                tmp_i /= 2;

                continue;
            }
            if (tmp_i % 5 == 0) {
                p.second++;
                tmp_i /= 5;

                continue;
            }
            break;
        }
    }

    return min(p.first, p.second);
}
```

</details>
