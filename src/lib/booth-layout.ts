/** 부스홍보게시판 배치도: 행 라벨과 행별 최대 열 번호 */
export const BOOTH_ROWS = ["거", "위", "와", "토", "끼"] as const;
export type BoothRowLabel = (typeof BOOTH_ROWS)[number];

export const BOOTH_ROW_MAX: Readonly<Record<BoothRowLabel, number>> = {
  거: 11,
  위: 11,
  와: 7,
  토: 3,
  끼: 8,
};

export const BOOTH_ROW_COLORS: Readonly<Record<BoothRowLabel, string>> = {
  거: "#2f80d2",
  위: "#2f80d2",
  와: "#999999",
  토: "#33aa8e",
  끼: "#33aa8e",
};

export function isValidBoothPosition(row: string, col: number): row is BoothRowLabel {
  const max = BOOTH_ROW_MAX[row as BoothRowLabel];
  return max !== undefined && Number.isInteger(col) && col >= 1 && col <= max;
}

export function boothPositionKey(row: string, col: number): string {
  return `${row}-${col}`;
}

/** 부스 하나가 차지한 열들. colEnd가 있으면 colNo~colEnd (관리자 구역용) */
export function boothCoveredCols(colNo: number, colEnd: number | null): number[] {
  const end = colEnd ?? colNo;
  return Array.from({ length: Math.max(end - colNo + 1, 1) }, (_, i) => colNo + i);
}

/** 배치도 위치 표시: "끼-1" 또는 "끼-1~2" */
export function boothPositionLabel(row: string, colNo: number, colEnd: number | null): string {
  return colEnd ? `${row}-${colNo}~${colEnd}` : `${row}-${colNo}`;
}

/**
 * 배치도 박스 하나. cols가 2개면 위아래로 나뉜 박스(칸마다 따로 클릭).
 * gridCol: 1=거, 2=위, 3=와, 4=토, 5=거-1(토-1 옆), 6=끼-1(가로 박스), 7=끼 / gridRow: 1~8
 */
export interface BoothLayoutBox {
  readonly row: BoothRowLabel;
  readonly cols: readonly number[];
  readonly gridCol: number;
  readonly gridRow: number;
  readonly horizontal?: boolean;
}

function column(
  row: BoothRowLabel,
  gridCol: number,
  boxes: readonly (readonly number[] | null)[],
): BoothLayoutBox[] {
  return boxes.flatMap((cols, i) => (cols ? [{ row, cols, gridCol, gridRow: i + 1 }] : []));
}

export const BOOTH_LAYOUT: readonly BoothLayoutBox[] = [
  ...column("거", 1, [null, [2], [3], [4, 5], [6], [7, 8], [9], [10, 11]]),
  ...column("위", 2, [[1], [2, 3], [4], [5], [6, 7], [8], [9, 10], [11]]),
  ...column("와", 3, [[1], [2], null, [3, 4], [5], null, [6, 7]]),
  ...column("토", 4, [[1], [2, 3]]),
  // 거-1은 성인존 밖으로 빼기 위해 토-1 옆에 둔다 (번호·데이터는 거-1 그대로)
  { row: "거", cols: [1], gridCol: 5, gridRow: 1 },
  { row: "끼", cols: [1], gridCol: 6, gridRow: 1, horizontal: true },
  ...column("끼", 7, [[2], [3], [4], [5], [6], [7], [8]]),
];

/** 배치도 컬럼 헤더(행 라벨 원) 위치 */
export const BOOTH_ROW_HEADER_COL: Readonly<Record<BoothRowLabel, number>> = {
  거: 1,
  위: 2,
  와: 3,
  토: 4,
  끼: 7,
};
