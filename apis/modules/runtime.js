/*
 * @Date: 2024-09-24 10:53:20
 * @LastEditors: error: git config user.name & please set dead value or install git
 * @LastEditTime: 2025-09-26 18:00:44
 * @Description:
 */
const http = uni.$u.http;

// 发送设备实时数据
export function serviceInvoke(data) {
  return http.post("/device/opertion/opendoor", data);
}
