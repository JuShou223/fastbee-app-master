/*
 * @Date: 2025-10-15 16:34:59
 * @LastEditors: error: git config user.name & please set dead value or install git
 * @LastEditTime: 2025-10-15 17:02:48
 * @Description:
 */
const http = uni.$u.http;
// 查询设备简短列表
export function listDeviceShort(params) {
  return http.request({
    url: "/hws/pointconfig/querypriceconfig",
    method: "post",
    data: params,
  });
}

export function listDevice(data) {
  return http.request({
    url: "/hws/overflow/getdeviceOverflow",
    method: "get",
    params: data,
  });
}
