<template>
  <span class="corners" aria-hidden="true">
    <svg v-for="n in 4" :key="n" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
      <path d="M4 62V22C4 10 10 4 22 4H62" />
      <path d="M9 48C7 29 14 18 26 20 36 22 34 35 26 33 20 32 21 25 26 26M48 9C29 7 18 14 20 26 22 36 35 34 33 26 32 20 25 21 26 26" />
      <path fill="currentColor" stroke="none" d="M8 8C17 8 22 12 23 21 13 21 8 17 8 8ZM36 9C42 15 51 15 59 8 51 5 42 5 36 9ZM9 36C15 42 15 51 8 59 5 51 5 42 9 36ZM30 36C38 35 43 38 45 45 37 45 32 43 30 36ZM36 30C35 38 38 43 45 45 45 37 43 32 36 30Z" />
    </svg>
  </span>
</template>
