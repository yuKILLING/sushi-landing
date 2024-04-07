<template>
    <section class="relative mb-52">
      <div class="flex flex-col justify-center items-center gap-10 mb-24">
        <h1 class="text-4xl text-[#FF8F1E]">The Best Food</h1>
        <p class="text-6xl font-main mb-52">Popular Dishes</p>
      </div>
      <div class="grid grid-cols-3 place-items-center px-52">
        <div>
          <img src="@/assets/pngs/one.png" alt="" class="absolute top-[270px] left-[300px]" />
          <div
            class="bg-[#FFF5F1] flex flex-col justify-center items-center gap-8 shadow-2xl w-[420px] h-[401px] rounded-[30px]"
          >
            <h4 class="font-main text-[45px] pt-20">Onigiri</h4>
            <p class="text-[25px]">Japanese Dish</p>
            <p class="text-[45px] text-[#FF9800]">10.99 $</p>
          </div>
        </div>
        <div>
          <img src="@/assets/pngs/two.png" alt="" class="absolute top-[240px]" />
          <div
            class="bg-[#FFF5F1] flex flex-col justify-center items-center gap-8 shadow-2xl w-[420px] h-[401px] rounded-[30px]"
          >
            <h4 class="font-main text-[45px] pt-20">Spring Roll</h4>
            <p class="text-[25px]">Japanese Dish</p>
            <p class="text-[45px] text-[#FF9800]">15.99 $</p>
          </div>
        </div>
        <div>
          <img src="@/assets/pngs/three.png" alt="" class="absolute top-[240px] right-[200px]" />
          <div
            class="bg-[#FFF5F1] flex flex-col justify-center items-center gap-8 shadow-2xl w-[420px] h-[401px] rounded-[30px]"
          >
            <h4 class="font-main text-[45px] pt-20">Sushi Roll</h4>
            <p class="text-[25px]">Japanese Dish</p>
            <p class="text-[45px] text-[#FF9800]">19.99 $</p>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
export default{

}
 </script>

<style scoped>

</style>