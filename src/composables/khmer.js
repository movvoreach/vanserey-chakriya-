export const khmer = (n, width = 2) => String(n).padStart(width, '0').replace(/\d/g, (d) => '០១២៣៤៥៦៧៨៩'[d])
