<script setup>
import { wedding } from '../../data/wedding.js'
import Bouquet from '../art/Bouquet.vue'
import Corners from '../art/Corners.vue'
</script>

<template>
  <footer class="screen cream farewell" data-enter="flip">
    <Bouquet class="on-left" />
    <Bouquet class="on-right" />
    <div class="stage">
      <article class="sheet">
        <Corners />
        <h2 v-reveal class="moul">សេចក្តីថ្លែងអំណរគុណ<br />និងសូមអភ័យទោស</h2>
        <p v-reveal="150">យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះវត្តមានដ៏ខ្ពង់ខ្ពស់របស់ ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្តទាំងអស់។</p>
        <p v-reveal="300">សូមមេត្តាអភ័យទោស ប្រសិនបើយើងខ្ញុំពុំបានជួបអញ្ជើញដោយផ្ទាល់ ឬមានកំហុសឆ្គងក្នុងការសរសេរឈ្មោះ និងងារ។</p>
        <p v-reveal:zoom="450" class="script" lang="en">{{ wedding.groom.en }} &amp; {{ wedding.bride.en }}</p>
        <p v-reveal="550"><strong>{{ wedding.date }}</strong></p>
      </article>
    </div>
  </footer>
</template>
