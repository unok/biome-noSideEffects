// ============================================
// 副作用あり（検出対象）
// ============================================

// 1. 引数への直接代入
function reassignParam(x: number) {
  x = 10; // NG: 引数への再代入
  return x;
}

// 2. 引数のプロパティへの代入
function mutateParam(obj: { value: number }) {
  obj.value = 100; // NG: 引数のミューテーション
}

// 3. 引数の配列への破壊的操作
function mutateArray(arr: number[]) {
  arr.push(1); // NG: 引数配列のミューテーション
  arr.pop();   // NG: 引数配列のミューテーション
}

// 4. グローバル変数への代入
function setGlobal() {
  window.myValue = "test"; // NG: グローバルへの代入
  globalThis.config = {};  // NG: グローバルへの代入
}

// 5. アロー関数での副作用
const arrowMutation = (obj: { count: number }) => {
  obj.count++; // NG: 引数のミューテーション
};

// 6. Object.assignで引数をターゲットにする
function mergeIntoTarget(target: object, source: object) {
  Object.assign(target, source); // NG: targetへのミューテーション
}

// 7. 引数オブジェクトへのdelete操作
function deleteProperty(obj: Record<string, unknown>) {
  delete obj.key; // NG: 引数オブジェクトのミューテーション
}

// 8. 引数配列のソート
function sortArray(arr: number[]) {
  arr.sort(); // NG: 引数配列のミューテーション
}

// 9. 単一引数アロー関数での副作用
const singleParamArrow = (arr: number[]) => {
  arr.reverse(); // NG: 引数配列のミューテーション
};

// ============================================
// 副作用なし（検出対象外）
// ============================================

// 純粋関数: 新しい値を返す
function pureAdd(a: number, b: number): number {
  return a + b;
}

// 純粋関数: 新しいオブジェクトを返す
function pureUpdate(obj: { value: number }): { value: number } {
  return { ...obj, value: obj.value + 1 };
}

// 純粋関数: 新しい配列を返す
function pureArrayOp(arr: number[]): number[] {
  return [...arr, 1];
}

// ローカル変数への操作（OK: 検出対象外）
function localMutation() {
  const localArr: number[] = [];
  localArr.push(1); // OK: ローカル変数
  localArr.sort();  // OK: ローカル変数
  return localArr;
}

// ローカル変数への再代入（OK: 検出対象外）
function localReassign() {
  let x = 1;
  x = 10; // OK: ローカル変数
  return x;
}

// ローカルオブジェクトへの変更（OK: 検出対象外）
function localObjectMutation() {
  const obj = { value: 0 };
  obj.value = 100; // OK: ローカル変数
  return obj;
}

// 新しいオブジェクトへのObject.assign（OK: 検出対象外）
function pureMerge(source1: object, source2: object) {
  return Object.assign({}, source1, source2); // OK: 新しいオブジェクトがターゲット
}

// 引数を読み取るだけ（OK: 検出対象外）
function readOnly(arr: number[]) {
  return arr.map(x => x * 2); // OK: mapは非破壊的
}
