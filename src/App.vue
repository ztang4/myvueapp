<template>
  <div class="container">
    <h1>Vue 3 + Element Plus Demo</h1>
    
    <!-- Button Example -->
    <el-button type="primary" @click="handleClick">Primary Button</el-button>
    <!-- Visual success/failure indicator after POST -->
    <div style="margin-top: 10px;">
      <el-alert
        v-if="logStatus"
        :title="logMessage"
        :type="logStatus"
        show-icon
        closable
        @close="() => { logStatus = ''; logMessage = '' }"
      />
    </div>
    
    <!-- Input Example -->
    <el-input v-model="inputValue" placeholder="Type something..." />
    
    <!-- Table Example -->
    <el-table :data="tableData" style="width: 100%">
      <el-table-column prop="date" label="Date" width="180" />
      <el-table-column prop="name" label="Name" width="180" />
      <el-table-column prop="address" label="Address" />
    </el-table>
    
    <!-- Dialog Example -->
    <el-button type="info" @click="dialogVisible = true">Open Dialog</el-button>
    <el-dialog v-model="dialogVisible" title="Welcome">
      <span>This is a simple dialog.</span>
      <template #footer>
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="dialogVisible = false">Confirm</el-button>
      </template>
    </el-dialog>
    
    <!-- Add Chart -->
    <div class="chart-container">
      <h2>First Row Data Visualization</h2>
      <el-row>
        <el-col :span="12">
          <div ref="chartRef" style="width: 100%; height: 400px;"></div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';

const inputValue = ref('');
const dialogVisible = ref(false);
const tableData = ref([
  { date: '2016-05-03', name: 'Tom', address: 'No. 189, Grove St, Los Angeles' },
  { date: '2016-05-02', name: 'Jerry', address: 'No. 37, Elm St, New York' },
  { date: '2016-05-04', name: 'Spike', address: 'No. 123, Oak St, Chicago' },
  { date: '2016-05-01', name: 'Tyke', address: 'No. 456, Pine St, San Francisco' },
  { date: '2016-05-08', name: 'Butch', address: 'No. 789, Maple St, Miami' },
]);

// visual log status
let logStatus = '';
let logMessage = '';

const handleClick = async () => {
  const message = `Button clicked at ${new Date().toISOString()}`;
  // preserve existing UX


  // set pending state briefly (optional)
  logStatus = 'info';
  logMessage = 'Sending log...';

  // send a log to local logger server (if running)
  try {
    const res = await fetch('http://localhost:4000/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, inputValue: inputValue.value })
    });

    if (res.ok) {
      logStatus = 'success';
      logMessage = 'Posted to log server.';
    } else {
      logStatus = 'error';
      logMessage = `Log server returned ${res.status}`;
    }
  } catch (err) {
    // non-fatal: warn in browser console if logger not reachable
    console.warn('Could not send log to local logger server:', err);
    logStatus = 'error';
    logMessage = 'Could not send log to local logger server.';
  }

  // auto-clear indicator after 4s
  setTimeout(() => {
    logStatus = '';
    logMessage = '';
  }, 4000);
};

const chartRef = ref(null);
let chart = null;

onMounted(() => {
  chart = echarts.init(chartRef.value);
  updateChart();
});

const updateChart = () => {
  if (!chart || tableData.value.length === 0) return;
  
  const firstRow = tableData.value[0];
  const option = {
    title: {
      text: 'First Row Data Analysis'
    },
    xAxis: {
      type: 'category',
      data: ['Name Length', 'Address Length', 'Day of Month']
    },
    yAxis: {
      type: 'value'
    },
    series: [{
      type: 'bar',
      data: [
        firstRow.name.length,
        firstRow.address.length,
        parseInt(firstRow.date.split('-')[2])
      ]
    }]
  };
  
  chart.setOption(option);
};

</script>

<style>
.container {
  padding: 20px;
}
.chart-container {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 4px;
}
</style>