import React from "react";
import circle from "../assets/circles_bg.png";
import image from "../assets/Task list view 3.png";
import task_image from "../assets/task.png";
import Google from "../assets/Goolgle login.svg";

function Login() {
  return (
    <div className="flex ">
      {/* Login Form */}
      <div className="ml-0  w-screen md:w-[40%] h-screen flex flex-col justify-center items-center relative">
        <div className="flex ml-[-180px] mt-[-140px] justify-center items-center h-full">
          <div className="flex w-[168px] h-[37px] ml-[-30px] md:ml-[-110px] mb-[-15px] md:mb-0 mt-[285px] md:mt-0">
            <img src={task_image} />
            <h1 className="whitespace-nowrap text-xl ml-2 text-center text-[26.19px] font-semibold text-[#7B1984]">
              Task Buddy
            </h1>
          </div>
        </div>
        <p className="text-black text-medium font-semibold font-urbanist absolute top-[55%] ml-8 mt-[-50px] transform -translate-y-1/2 md:mr-[100px]">
          Streamline your workflow and track process effortlessly with our task
          management app
        </p>

        {/* Button */}
        <div
          onClick={() => console.log("Button Clicked")}
          className="hover:cursor-pointer mt-2 absolute top-[57%] ml-8 transform -translate-y-1/2 "
        >
          <img src={Google} className="ml-[-30px] md:ml-[-80px]" />
        </div>

        <img
          src={circle}
          width="177px"
          height="177px"
          className="md:hidden mb-[100px]"
        />
      </div>

      {/* Photos */}
      <div className="hidden md:block h-screen w-[60%] overflow-hidden relative ">
        <img src={circle} width="1257px" height="814px" className="absolute" />
        <img
          src={image}
          width="646px"
          height={100}
          className="absolute top-10 object-cover left-[200px]"
        />
      </div>
    </div>
  );
}

export default Login;
