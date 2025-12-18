import avatar from '../../assets/avatar.svg'

export default function Home() {
  return (
    <div className="h-[550px] bg-[#1ABC9C] flex justify-center align-center items-center flex-col text-white gap-4">
      <img className='w-60 mb-5' src={avatar} alt="" />
      <p className='text-[40px]/[48px] font-[700]'>START FRAMEWORK</p>
      <div class="flex items-center gap-4 w-50">
  <div class="flex-1 h-[4px] bg-white"></div>
  <span class="text-white">★</span>
  <div class="flex-1 h-[4px] bg-white"></div>
</div>


      <p>Graphic Artist - Web Designer - Illustrator</p>
    </div>
  )
}
