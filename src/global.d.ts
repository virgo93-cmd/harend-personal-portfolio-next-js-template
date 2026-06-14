declare module 'bootstrap/dist/js/bootstrap.bundle.min';
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}
declare module 'swiper/css';
declare module 'swiper/css/navigation';