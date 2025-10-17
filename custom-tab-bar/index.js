var e = getApp();
Component({
  lifetimes: { attached: function () {} },
  data: { isIpx: !!e.globalData.isIpx, page: "index", profile: "" },
  methods: {
    onPageShow(page, profile) {
      console.log("profile", profile);
      this.setData({ page: page, profile });
    },
    bindGetUserInfo: function (n) {
      wx.scanCode({
        success: function (e) {
          // a.getScan(e);
          console.log(e);
        },
        complete: function () {
          wx.hideLoading();
        },
      });
      return;
      var a = this,
        t = n.detail.userInfo;
      "getUserInfo:fail auth deny" != n.detail.errMsg
        ? e.globalData.userInfo &&
          (wx.showLoading({ title: "扫描准备中…" }),
          a.data.profile
            ? wx.scanCode({
                success: function (e) {
                  a.getScan(e);
                },
                complete: function () {
                  wx.hideLoading();
                },
              })
            : ((t.sex =
                1 == n.detail.userInfo.gender
                  ? "M"
                  : 2 == n.detail.userInfo.gender
                  ? "F"
                  : "M"),
              (t.headImgUrl = n.detail.userInfo.avatarUrl),
              (t.pid = e.globalData.pid),
              e.updateUserInfo(t).then(function (e) {
                wx.scanCode({
                  success: function (e) {
                    a.getScan(e);
                  },
                  complete: function () {
                    wx.hideLoading();
                  },
                }),
                  a.triggerEvent("loginEvent", { isLogined: !0 });
              })))
        : wx.showToast({
            title: "扫码需要授权获取信息，请重试",
            mask: !0,
            icon: "none",
          });
    },
    gourl: function (n) {
      var d = this;
      if ("msg" != n.target.dataset.type) {
        var a = n.currentTarget.dataset.type,
          t = getCurrentPages(),
          o = t[t.length - 1].route;
        e.globalData.clickNum;
        console.log("profile", d.data.profile, a);
        if (d.data.profile)
          switch (a) {
            case "scan":
              wx.scanCode({
                success: function (e) {
                  console.log(e), this.getScan(e);
                },
                complete: function () {
                  wx.hideLoading();
                },
              });
              break;
            case "index":
              console.log("index", o, "pages/tabBar/home/index" === o);
              if ("pages/tabBar/home/index" === o) return;
              wx.switchTab({ url: "/pages/tabBar/home/index" });
              break;
            case "mine":
              console.log("mine", o);
              if ("pages/tabBar/user/index" === o) return;
              wx.switchTab({ url: "/pages/tabBar/user/index" });
              break;
          }
      }
    },
    getScan: function (n) {
      var a = n.result;
      if (e.globalData.userInfo.nickName && e.globalData.userInfo.phone)
        if (
          (console.log(a), -1 === a.indexOf("/c/recycling/page_buy_by_point/"))
        )
          if (-1 === a.indexOf("/c/recycling/mch"))
            if (-1 === a.indexOf("/recycling/page_feedback"))
              if (-1 === a.indexOf("/c/recycling/t?"))
                -1 === a.indexOf("/recycling/page_select_goods")
                  ? (console.log(n),
                    e
                      .request({
                        url: "/appLogin",
                        data: { scanResult: n.result },
                      })
                      .then(function (e) {
                        wx.showToast({ title: "扫码成功", icon: "none" });
                      }))
                  : wx.navigateTo({
                      url:
                        "/pages/app/goodsList/index?scene=" +
                        encodeURIComponent(a),
                    });
              else {
                var t = getCurrentPages();
                "pages/app/index/index" == t[t.length - 1].route
                  ? wx.redirectTo({
                      url: "/pages/app/index/index?q=" + encodeURIComponent(a),
                    })
                  : wx.navigateTo({
                      url: "/pages/app/index/index?q=" + encodeURIComponent(a),
                    });
              }
            else
              wx.navigateTo({
                url:
                  "/pages/complaint/index?deviceCode=" +
                  a.split("deviceCode=")[1],
              });
          else
            wx.navigateTo({
              url: "/pages/payment/payment?q=" + encodeURIComponent(a),
            });
        else
          wx.navigateTo({
            url: "/pages/integralGift/index?qw=" + encodeURIComponent(a),
          });
      else
        wx.showModal({
          title: "提示",
          content: "此功能需完善注册信息",
          success: function () {
            wx.reLaunch({ url: "/pages/index/index" });
          },
        });
    },
  },
});
