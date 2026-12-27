import { expect } from "vitest"
export function compare<T>(src: T | undefined, dst: T | undefined) {
  if (src === undefined || dst === undefined) {
    expect(src).toEqual(dst);
  }
  if (src && Object.hasOwn(src, "createdAt") && dst && Object.hasOwn(dst, "createdAt")) {
    // @ts-ignore
    dst.createdAt = src.createdAt;
  }
  if (src && Object.hasOwn(src, "createdBy") && dst && Object.hasOwn(dst, "createdBy")) {
    // @ts-ignore
    dst.createdBy = src.createdBy;
  }
  if (src && Object.hasOwn(src, "updatedAt") && dst && Object.hasOwn(dst, "updatedAt")) {
    // @ts-ignore
    dst.updatedAt = src.updatedAt;
  }
  if (src && Object.hasOwn(src, "updatedBy") && dst && Object.hasOwn(dst, "updatedBy")) {
    // @ts-ignore
    dst.updatedBy = src.updatedBy;
  }
  if (dst && Object.hasOwn(dst, "force") && src && !Object.hasOwn(src, "force") ) {
    // @ts-ignore
    src.force = false;
  }
  if (dst && Object.hasOwn(dst, "consultation") && src && !Object.hasOwn(src, "consultation")) {
    // @ts-ignore
    src.consultation = undefined;
  }
  expect(src).toEqual(dst);
}