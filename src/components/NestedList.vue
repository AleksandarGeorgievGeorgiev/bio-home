<template>
  <component :is="listTag" class="pill-list">
    <li v-for="(item, index) in listData.children" :key="index">
      <!-- Render list item text -->
      <span v-if="item.type === 'list-item'" class="pill">
        {{ item.children[0].text }}
      </span>

      <!-- Check if the current item has a nested list -->
      <div v-if="item.type === 'list'">
        <p
          v-for="(subItem, indexSubitem) in item.children"
          :key="indexSubitem"
          style="font-weight: 500"
        >
          {{ subItem.children[0].text }}
        </p>
      </div>
    </li>
  </component>
</template>

<script>
export default {
  name: "NestedList",
  props: {
    listData: {
      type: Object,
      required: true,
    },
  },
  computed: {
    listTag() {
      return "ul";
    },
  },
};
</script>

<style scoped>
.pill-list {
  list-style-type: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pill {
  background-color: #7899a0;
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  display: inline-block;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
}
</style>
