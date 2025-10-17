<template>
  <view class="page-content">

    <!-- 主要内容区域 -->
    <view class="main-content">
      <!-- 左侧分类导航 -->
      <view class="category-sidebar">
        <view v-for="category in categories" :key="category.id" class="category-item"
          :class="{ active: activeCategory === category.id }" @click="setActiveCategory(category.id)">
          <view class="category-icon">{{ category.icon }}</view>
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>

      <!-- 右侧内容区域 -->
      <view class="content-area">
        <!-- 标签切换 -->
        <view class="tab-header">
          <view class="tab-item" :class="{ active: activeTab === 'recyclable' }" @click="setActiveTab('recyclable')">
            可回收物
          </view>
          <view class="tab-item" :class="{ active: activeTab === 'non-recyclable' }"
            @click="setActiveTab('non-recyclable')">
            不可回收物
          </view>
        </view>

        <!-- 物品网格 -->
        <scroll-view class="items-grid" scroll-y="true">
          <view class="items-container">
            <view v-for="item in currentItems" :key="item.id" class="item-card">
              <view class="item-image">
                <image :src="item.image" :alt="item.name" mode="aspectFill" />
              </view>
              <text class="item-name">{{ item.name }}</text>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ClassificationPage',
  data() {
    return {
      activeCategory: 'metal',
      activeTab: 'recyclable',
      categories: [
        {
          id: 'metal',
          name: '金属类',
          icon: '🔶'
        },
        {
          id: 'plastic',
          name: '塑料类',
          icon: '🛍️'
        },
        {
          id: 'textile',
          name: '纺织物',
          icon: '👕'
        },
        {
          id: 'paper',
          name: '纸类',
          icon: '📦'
        },
        {
          id: 'bottle',
          name: '饮料瓶',
          icon: '🍼'
        }
      ],
      recyclableItems: {
        metal: [
          {
            id: 1,
            name: '罐头',
            image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 2,
            name: '电线',
            image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 3,
            name: '金属餐具',
            image: 'https://images.pexels.com/photos/6419/food-kitchen-cutting-board-cooking.jpg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 4,
            name: '平底锅',
            image: 'https://images.pexels.com/photos/4226924/pexels-photo-4226924.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 5,
            name: '保温杯/瓶',
            image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 6,
            name: '水龙头',
            image: 'https://images.pexels.com/photos/6419/food-kitchen-cutting-board-cooking.jpg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 7,
            name: '奶粉罐',
            image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 8,
            name: '铁质置物架',
            image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        plastic: [
          {
            id: 9,
            name: '塑料瓶',
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 10,
            name: '塑料袋',
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        textile: [
          {
            id: 11,
            name: '旧衣服',
            image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 12,
            name: '床单',
            image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        paper: [
          {
            id: 13,
            name: '纸箱',
            image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 14,
            name: '报纸',
            image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        bottle: [
          {
            id: 15,
            name: '玻璃瓶',
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          },
          {
            id: 16,
            name: '饮料瓶',
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ]
      },
      nonRecyclableItems: {
        metal: [
          {
            id: 17,
            name: '生锈金属',
            image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        plastic: [
          {
            id: 18,
            name: '污染塑料',
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        textile: [
          {
            id: 19,
            name: '破损衣物',
            image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        paper: [
          {
            id: 20,
            name: '湿纸巾',
            image: 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ],
        bottle: [
          {
            id: 21,
            name: '破损玻璃',
            image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'
          }
        ]
      }
    }
  },
  computed: {
    currentItems() {
      const items = this.activeTab === 'recyclable' ? this.recyclableItems[this.activeCategory]
        : this.nonRecyclableItems[this.activeCategory];
      return items || [];
    }
  },
  methods: {
    setActiveCategory(categoryId) {
      this.activeCategory = categoryId;
    },
    setActiveTab(tab) {
      this.activeTab = tab;
    },
    goBack() {
      uni.navigateBack();
    }
  }
}
</script>

<style scoped>
.page-content {
  height: 100vh;
  display: flex;
  flex-direction: column;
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
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  background-color: #fff;
  border-bottom: 2rpx solid #eee;
}

.back-button {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 48rpx;
  color: #333;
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

/* 主要内容区域 */
.main-content {
  flex: 1;
  display: flex;
  background-color: #fff;
}

/* 左侧分类导航 */
.category-sidebar {
  width: 120rpx;
  background-color: #f8f8f8;
  border-right: 2rpx solid #eee;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32rpx 16rpx;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.category-item:hover {
  background-color: #f0f0f0;
}

.category-item.active {
  background-color: #fff;
  border-right: 6rpx solid #f08300;
}

.category-icon {
  font-size: 48rpx;
  margin-bottom: 16rpx;
}

.category-name {
  font-size: 24rpx;
  color: #666;
  text-align: center;
  font-weight: 500;
}

.category-item.active .category-name {
  color: #f08300;
  font-weight: 600;
}

/* 右侧内容区域 */
.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 标签切换 */
.tab-header {
  display: flex;
  flex-shrink: 0;
  padding: 32rpx 40rpx 0;
  border-bottom: 2rpx solid #eee;
}

.tab-item {
  padding: 24rpx 0;
  margin-right: 64rpx;
  font-size: 32rpx;
  font-weight: 500;
  color: #999;
  cursor: pointer;
  position: relative;
  transition: color 0.2s ease;
}

.tab-item.active {
  color: #333;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 6rpx;
  background-color: #FFD700;
  border-radius: 4rpx;
}

/* 物品网格 */
.items-grid {
  flex: 1;
  height: 100%;
}

.items-container {
  display: flex;
  flex-wrap: wrap;
  padding: 40rpx;
}

.item-card {
  width: calc(50% - 80rpx);
  margin: 0 8rpx 32rpx 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32rpx;
  background-color: #fff;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.item-card:active {
  transform: translateY(-4rpx);
}

.item-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 16rpx;
  overflow: hidden;
  margin-bottom: 24rpx;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-name {
  font-size: 28rpx;
  color: #333;
  text-align: center;
  font-weight: 500;
}
</style>