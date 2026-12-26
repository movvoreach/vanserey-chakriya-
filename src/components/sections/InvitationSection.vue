<script setup>
import { CalendarPlus, MapPin } from 'lucide-vue-next'
import { calendarUrl, parents, wedding } from '../../data/wedding.js'
import Corners from '../art/Corners.vue'
import Medallion from '../art/Medallion.vue'

const sides = ['left', 'right']
</script>

<template>
  <section class="screen floral" data-enter="flip"><div class="stage">
    <article class="sheet">
      <Corners />
      <h2 v-reveal class="moul">{{ wedding.title }}</h2>
      <div class="parents">
        <p v-for="(p, i) in parents" :key="p.km[0]" v-reveal:[sides[i]]>{{ p.km[0] }}<br />{{ p.km[1] }}</p>
      </div>
      <h3 v-reveal class="moul">មានកិត្តិយសសូមគោរពអញ្ជើញ</h3>
      <p v-reveal="120">ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និង ប្រិយមិត្តអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តី ជ័យមង្គលក្នុង ពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស-ស្រី របស់យើងខ្ញុំ ។</p>
      <div class="couple">
        <p v-reveal:left="250">កូនប្រុសនាម<strong class="moul">{{ wedding.groom.full }}</strong></p>
        <Medallion v-reveal:zoom />
        <p v-reveal:right="250">កូនស្រីនាម<strong class="moul">{{ wedding.bride.full }}</strong></p>
      </div>
    </article>
  </div></section>

  <section class="screen blue"><div class="stage">
    <article class="sheet">
      <Corners />
      <div v-reveal:zoom class="datebox moul">
        <span class="month">ខែ{{ wedding.parts.month }}</span>
        <span class="line">{{ wedding.parts.weekday }}</span><b>{{ wedding.parts.day }}</b><span class="line">{{ wedding.parts.time }}</span>
        <span class="year">{{ wedding.parts.year }}</span>
      </div>
      <p v-reveal="150">ពិសាភោជនាហារប្រព្រឹត្តនៅ {{ wedding.lunarDate }} ត្រូវនឹងថ្ងៃ ទី១៣ ខែកុម្ភៈ ឆ្នាំ២០២៧ {{ wedding.time }} ស្ថិតនៅ{{ wedding.venue }} {{ wedding.address }} ដោយមេត្រីភាព។</p>
      <div v-reveal class="actions">
        <a class="btn" :href="wedding.mapUrl" target="_blank" rel="noreferrer"><MapPin :size="18" />មើលទីតាំង</a>
        <a class="btn ghost" :href="calendarUrl" target="_blank" rel="noreferrer"><CalendarPlus :size="18" />រក្សាទុកក្នុងប្រតិទិន</a>
      </div>
    </article>
  </div></section>

  <section class="screen floral" data-enter="slide"><div class="stage">
    <article class="sheet english" lang="en">
      <Corners />
      <p v-reveal class="script">The Wedding Invitation</p>
      <div class="parents">
        <p v-for="(p, i) in parents" :key="p.en[0]" v-reveal:[sides[i]]>{{ p.en[0] }}<br />{{ p.en[1] }}</p>
      </div>
      <p v-reveal>Cordially request the honor of your presence on the auspicious occasion of the wedding ceremony of our children</p>
      <p v-reveal:zoom class="script en-names">{{ wedding.groom.en }}<br />{{ wedding.bride.en }}</p>
      <p v-reveal>On Saturday, 13<sup>th</sup> February 2027, at 4:00 PM, at the groom’s house, Kamboa Village, Boeng Tranh Commune, Samrong District, Takeo Province. (Please see map) Thank you!</p>
    </article>
  </div></section>
</template>
