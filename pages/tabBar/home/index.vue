<template>
	<view class="page-content">
		<!-- 状态栏 - 在Uniapp中通常使用原生导航栏，这里保留作为模拟 -->
		<!-- <view class="status-bar">
			<view class="time">15:35</view>
			<view class="status-icons">
				<span class="signal">⚡️ 5G</span>
				<span class="battery">🔋 21</span>
			</view>
		</view> -->

		<!-- 顶部导航 -->
		<!-- <view class="top-nav">
			<text class="title">猴卫士智能回收机</text>
			<view class="nav-icons">
				<text class="nav-icon">•••</text>
				<text class="nav-icon">⚪</text>
			</view>
		</view> -->

		<!-- 功能模块网格 -->
		<view class="function-grid">
			<view v-for="item in functionItems" :key="item.id" class="function-item" @click="handleFunctionClick(item.id)">
				<view class="function-icon">
					<!-- <text class="icon-text">{{ item.icon }}</text> -->
					<image class="function-icon-image" :src="item.icon"></image>
				</view>
				<text class="function-label">{{ item.label }}</text>
			</view>
		</view>

		<!-- 开箱投递醒目入口 -->
		<view class="delivery-entrance" @click="handleDeliveryClick">
			<view class="delivery-content">
				<image src="https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/icon-machine2.png" class="delivery-icon">
				</image>
				<view class="delivery-text">
					<view class="delivery-title">开箱投递</view>
					<view class="delivery-subtitle">选择投递类型，轻松回收</view>
				</view>
				<view class="delivery-arrow">❯</view>
			</view>
			<view class="guide-hand">
				<view class="guide-hand__circle circle1"></view>
				<view class="guide-hand__circle circle2"></view>
				<image class="guide-hand__image" src="https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/hand.png">
				</image>
			</view>
		</view>

		<!-- 客服电话 -->
		<view class="customer-service">
			<text class="phone-icon">📞</text>
			<text class="phone-text">客服电话：4006868272</text>
		</view>

		<!-- 积分统计 -->
		<view class="stats-section">
			<view class="stat-item" @click="handleCurrentPointsClick">
				<view class="stat-title">当前积分</view>
				<view class="stat-value">{{ currentPoints }}</view>
				<view class="stat-sub">待入账积分 {{ pendingPoints }}</view>
			</view>
			<view class="stat-divider"></view>
			<view class="stat-item" @click="handleRewardMoneyClick">
				<view class="stat-title">环保奖励金(元)</view>
				<view class="stat-value">{{ rewardMoney }}</view>
				<view class="stat-sub">投递次数 {{ deliveryCount }}</view>
			</view>
		</view>

		<!-- 搜索框 -->
		<view class="search-section">
			<view class="search-box">
				<input type="text" v-model="searchText" placeholder="输入设备名称搜索" class="search-input" />
				<text class="search-icon">🔍</text>
			</view>
		</view>

		<!-- 附近地点列表 -->
		<view class="location-list">
			<view v-for="location in nearbyLocations" :key="location.id" class="location-item"
				@click="handleLocationClick(location.id)">
				<view class="location-info">
					<view class="location-header">
						<text class="location-icon">📍</text>
						<text class="location-name">{{ location.name }}</text>
						<text class="location-distance">{{ location.distance }}</text>
					</view>
					<view class="location-status">
						<text class="status-tag">{{ location.status }}</text>
					</view>
				</view>
				<text class="arrow-right">❯</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'HomePage',
	props: {
		currentPoints: {
			type: Number,
			default: 0
		},
		pendingPoints: {
			type: Number,
			default: 17
		},
		rewardMoney: {
			type: Number,
			default: 0
		},
		deliveryCount: {
			type: Number,
			default: 2
		}
	},
	data() {
		return {
			searchText: '',
			functionItems: [
				{
					id: 'classify',
					icon: 'https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/icon-e01.png',
					label: '回收分类',
					iconClass: 'icon-orange'
				},
				{
					id: 'nearby',
					icon: 'https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/icon-e02.png',
					label: '附近回收机',
					iconClass: 'icon-green'
				},
				{
					id: 'pickup',
					icon: 'https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/icon-e03.png',
					label: '上门回收',
					iconClass: 'icon-blue'
				},
				{
					id: 'video',
					icon: 'https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/nav_video.png',
					label: '宣传视频',
					iconClass: 'icon-orange-red'
				},
				{
					id: 'inspect',
					icon: 'https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/nav_signIn.png',
					label: '巡查监督',
					iconClass: 'icon-pink'
				},
				{
					id: 'feedback',
					icon: 'https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/navtoudijilu.png',
					label: '投诉与反馈',
					iconClass: 'icon-yellow'
				}
			],
			nearbyLocations: [
				{
					id: 1,
					name: '佳丽商城',
					distance: '0.20km',
					status: '正常投递'
				},
				{
					id: 2,
					name: '东湖花园',
					distance: '0.60km',
					status: '正常投递'
				}
			]
		}
	},
	onShow() {
		// #ifdef MP-WEIXIN
		if (typeof this.$mp.page.getTabBar === 'function') {
			this.$mp.page.getTabBar((tabBar) => {
				tabBar.onPageShow('index', this.profile)
			})
		}
		// #endif
	},
	methods: {
		handleFunctionClick(functionId) {
			console.log('Function clicked:', functionId);
			switch (functionId) {
				case 'classify':
					uni.navigateTo({
						url: '/recycleBox/typeList/index'
					})
					break;
				case 'feedback':
					this.handleFeedbackClick();
					break;
				case 'nearby':
					uni.navigateTo({
						url: '/recycleBox/NearbyBoxPage'
					})
					break;
				default:
					break;
			}
			// this.$emit('function-click', functionId)
		},
		handleLocationClick(locationId) {
			this.$emit('location-click', locationId)
		},
		handleDeliveryClick() {
			// this.$emit('delivery-click')
			uni.navigateTo({
				url: '/recycleBox/DeliverySelectionPage'
			})
		},
		handleCurrentPointsClick() {
			// this.$emit('current-points-click')
			uni.navigateTo({
				url: '/recycleBox/MyDeliveryPage'
			})
		},
		handleRewardMoneyClick() {
			// this.$emit('reward-money-click')
			uni.navigateTo({
				url: '/recycleBox/MyPointsPage'
			})
		},
		handleFeedbackClick() {
			uni.navigateTo({
				url: '/recycleBox/FeedbackPage'
			})
		}
	}
}
</script>

<style scoped>
.page-content {
	/* background-image: url('https://hws-dudao-oss.oss-cn-beijing.aliyuncs.com/smartbox/hws-bg.png');
	background-size: 100% auto;*/
	padding-bottom: 160rpx;
	background-color: #f5f5f5;
}

/* 状态栏 */
.status-bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 16rpx 32rpx;
	background-color: #fff;
	font-size: 28rpx;
	font-weight: 600;
}

.status-icons {
	display: flex;
	gap: 16rpx;
}

.signal,
.battery {
	font-size: 24rpx;
}

/* 顶部导航 */
.top-nav {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 32rpx;
	background-color: #fff;
	border-bottom: 2rpx solid #eee;
}

.title {
	font-size: 36rpx;
	font-weight: 600;
	color: #333;
	margin: 0;
}

.nav-icons {
	display: flex;
	gap: 24rpx;
}

.nav-icon {
	font-size: 32rpx;
	color: #666;
}

/* 功能模块网格 */
.function-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 48rpx;
	padding: 64rpx 48rpx;
	background-color: #fff;
	margin: 16rpx 0;
}

.function-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 24rpx;
	cursor: pointer;
	transition: transform 0.2s ease;
}

.function-item:hover {
	transform: translateY(-4rpx);
}

.function-icon {
	width: 120rpx;
	height: 120rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 48rpx;
}

.function-icon-image {
	width: 100rpx;
	height: 100rpx;
	border-radius: 50%;
}

.icon-orange {
	background: linear-gradient(135deg, #f08300, #FF6B35);
}

.icon-green {
	background: linear-gradient(135deg, #00D4B6, #40E0D0);
}

.icon-blue {
	background: linear-gradient(135deg, #007AFF, #5AC8FA);
}

.icon-orange-red {
	background: linear-gradient(135deg, #f08300, #FF3B30);
}

.icon-pink {
	background: linear-gradient(135deg, #FF2D92, #f08300);
}

.icon-yellow {
	background: linear-gradient(135deg, #FFCC02, #f08300);
}

.function-label {
	font-size: 28rpx;
	color: #333;
	text-align: center;
	font-weight: 500;
}

/* 客服电话 */
.customer-service {
	text-align: center;
	padding: 40rpx;
	background-color: #fff;
	font-size: 32rpx;
	color: #f08300;
	font-weight: 500;
}

.phone-icon {
	margin-right: 16rpx;
}

/* 积分统计 */
.stats-section {
	display: flex;
	background-color: #fff;
	margin: 16rpx 0;
	padding: 48rpx 0;
}

.stat-item {
	flex: 1;
	text-align: center;
	cursor: pointer;
	transition: background-color 0.2s ease;
}

.stat-item:hover {
	background-color: #f8f8f8;
}

.stat-title {
	font-size: 28rpx;
	color: #666;
	margin-bottom: 24rpx;
}

.stat-value {
	font-size: 64rpx;
	font-weight: 600;
	color: #f08300;
	margin-bottom: 16rpx;
}

.stat-sub {
	font-size: 24rpx;
	color: #999;
}

.stat-divider {
	width: 2rpx;
	background-color: #eee;
	margin: 0 32rpx;
}

/* 搜索框 */
.search-section {
	padding: 32rpx;
	background-color: #fff;
	margin: 16rpx 0;
}

.search-box {
	position: relative;
	display: flex;
	align-items: center;
}

.search-input {
	flex: 1;
	padding: 24rpx 32rpx;
	padding-right: 96rpx;
	border: 4rpx solid #eee;
	border-radius: 50rpx;
	font-size: 28rpx;
	outline: none;
	background-color: #f8f8f8;
}

.search-input:focus {
	border-color: #f08300;
	background-color: #fff;
}

.search-icon {
	position: absolute;
	right: 32rpx;
	font-size: 32rpx;
	color: #999;
}

/* 附近地点列表 */
.location-list {
	background-color: #fff;
	margin: 16rpx 0 160rpx;
}

.location-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 32rpx;
	border-bottom: 2rpx solid #f0f0f0;
	cursor: pointer;
	transition: background-color 0.2s ease;
}

.location-item:hover {
	background-color: #f8f8f8;
}

.location-item:last-child {
	border-bottom: none;
}

.location-info {
	flex: 1;
}

.location-header {
	display: flex;
	align-items: center;
	gap: 16rpx;
	margin-bottom: 16rpx;
}

.location-icon {
	font-size: 28rpx;
}

.location-name {
	font-size: 32rpx;
	font-weight: 500;
	color: #333;
}

.location-distance {
	margin-left: auto;
	font-size: 28rpx;
	color: #999;
}

.status-tag {
	display: inline-block;
	padding: 8rpx 24rpx;
	background-color: #00D4B6;
	color: white;
	border-radius: 24rpx;
	font-size: 24rpx;
	font-weight: 500;
}

.arrow-right {
	font-size: 32rpx;
	color: #ccc;
}

/* 开箱投递入口 - 全新设计 */
.delivery-entrance {
	margin: 24rpx;
	background: linear-gradient(145deg, #f08300, #ff9a00, #ffb347);
	border-radius: 20rpx;
	padding: 36rpx 32rpx;
	cursor: pointer;
	box-shadow:
		0 8rpx 32rpx rgba(240, 131, 0, 0.25),
		inset 0 1rpx 0 rgba(255, 255, 255, 0.3);
	transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	position: relative;
	overflow: hidden;
}

.delivery-entrance::before {
	content: '';
	position: absolute;
	top: 0;
	left: -100%;
	width: 100%;
	height: 100%;
	background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
	transition: left 0.6s ease;
}

.delivery-entrance:hover {
	transform: translateY(-2rpx);
	box-shadow:
		0 16rpx 48rpx rgba(240, 131, 0, 0.35),
		inset 0 1rpx 0 rgba(255, 255, 255, 0.4);
}

.delivery-entrance:hover::before {
	left: 100%;
}

.delivery-entrance:active {
	transform: translateY(1rpx);
	box-shadow:
		0 4rpx 16rpx rgba(240, 131, 0, 0.3),
		inset 0 1rpx 0 rgba(255, 255, 255, 0.3);
}

.delivery-content {
	display: flex;
	align-items: center;
	color: #ffffff;
	position: relative;
	z-index: 2;
}

.delivery-icon {
	width: 72rpx;
	height: 72rpx;
	background: rgba(255, 255, 255, 0.15);
	border-radius: 16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 36rpx;
	margin-right: 20rpx;
	border: 1rpx solid rgba(255, 255, 255, 0.2);
	transition: all 0.3s ease;
}

.delivery-entrance:hover .delivery-icon {
	background: rgba(255, 255, 255, 0.25);
	transform: rotate(5deg) scale(1.05);
}

.delivery-text {
	flex: 1;
	line-height: 1.4;
}

.delivery-title {
	font-size: 32rpx;
	font-weight: 600;
	margin-bottom: 6rpx;
	text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.1);
}

.delivery-subtitle {
	font-size: 24rpx;
	opacity: 0.9;
	font-weight: 400;
}

.delivery-arrow {
	font-size: 24rpx;
	opacity: 0.8;
	transform: translateX(0);
	transition: transform 0.3s ease;
	margin-left: 12rpx;
}

.delivery-entrance:hover .delivery-arrow {
	transform: translateX(6rpx);
	opacity: 1;
}

/* 添加一个小装饰点 */
.delivery-entrance::after {
	content: '';
	position: absolute;
	top: 24rpx;
	right: 24rpx;
	width: 8rpx;
	height: 8rpx;
	background: rgba(255, 255, 255, 0.6);
	border-radius: 50%;
	opacity: 0.7;
}


.guide-hand {
	pointer-events: none;
	position: absolute;
	top: 60rpx;
	right: 80rpx;
}

.guide-hand0 {
	transform: skew(0, -25.6deg);
	top: -40rpx;
	right: -80rpx;
}

.guide-hand1 {
	transform: skew(0, -25.6deg);
	top: -40rpx;
	right: -80rpx;
}

.guide-hand2 {
	transform: skew(0, 25.6deg);
	top: 10rpx;
	right: -100rpx;
}

.guide-hand3 {
	transform: skew(0, -25.6deg);
	top: -40rpx;
	right: -80rpx;
}

.guide-hand__circle {
	position: absolute;
	top: -2rpx;
	left: -2rpx;
	width: 18rpx;
	height: 18rpx;
	border-radius: 50%;
	background-color: #fff;
}

.circle1 {
	animation: circle1 0.96s infinite ease-in-out both;
}

.circle2 {
	animation: circle2 0.96s infinite ease-in-out both;
}

@keyframes circle1 {
	0% {
		opacity: 0;
		transform: scale(1);
	}

	50% {
		opacity: 0.4;
	}

	100% {
		opacity: 0;
		transform: scale(2);
	}
}

@keyframes circle2 {
	0% {
		opacity: 0;
		transform: scale(1);
	}

	50% {
		opacity: 0.4;
	}

	100% {
		opacity: 0;
		transform: scale(3.4);
	}
}

.guide-hand__image {
	width: 84rpx;
	height: 94rpx;
	animation: hand 0.96s infinite both;
}

@keyframes hand {
	0% {
		transform: scale(1.2);
	}

	50% {
		transform: scale(1);
	}

	100% {
		transform: scale(1.2);
	}
}
</style>