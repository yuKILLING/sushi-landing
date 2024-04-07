<template>
    <section
      class="bg-[#2F221C] w-[1280px] h-[500px] m-auto flex justify-center items-center rounded-[100px] gap-14 mb-52"
    >
      <div>
        <img src="@/assets/pngs/last.png" alt="" />
      </div>
      <div class="flex flex-col gap-10">
        <p class="text-4xl text-[#FF8F1E]">Newsletter</p>
        <h5 class="text-5xl font-bold font-main text-white w-[394px]">
          Subscribe for latest update
        </h5>
        <form class="flex justify-center items-center relative cursor-pointer mt-10">
          <input
            placeholder="Enter Email"
            class="placeholder:text-black bg-[#D9D9D9] w-[451px] h-[78px] outline-none text-[25px] rounded-[70px] pl-10 pr-[200px]"
          />
          <p
            class="bg-[#FF8F1E] text-white text-[25px] absolute w-[183px] h-[60px] flex items-center justify-center rounded-[60px] right-2"
          >
            Subscribe
          </p>
        </form>
      </div>
    </section>
</template>

<script>
export default{

}
 </script>

<style scoped>

</style>