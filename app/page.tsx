"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";

type FormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  dob: string;
  tob: string;
  fovMonth: string;
  gender: "male" | "female" ;
  hobbies: string[];
  country: string;
  age: number;
  color: string;
  experience: number;
  resume: FileList;
  website: string;
  address: string;
};

const zodSchema = z.object({
  gender: z.enum(["male", "female"], {
    error: "please select gender",
  }),
  hobbies: z.array(z.string()).nonempty("select at least one hobby"),
  country: z.string().nonempty("country requried"),
  age: z
    .string()
    .transform((val) => Number(val))
    .refine((val) => val >= 18 && val <= 80, { message: "Age must be 18-80" }),
  color: z.string(),
  experience: z
    .string()
    .transform((val) => Number(val))
    .refine((val) => val >= 0 && val <= 10, { message: "Experience 0-10" }),
  resume: z.any().refine((file) => file?.length > 0, {
    message: "please upload CV",
  }),
  website: z
    .string()
    .optional()
    .refine((val) => !val || /^(https?:\/\/)/.test(val), {
      message: "Invalid URL",
    }),
  address: z.string().nonempty("Addres required"),
});

export default function Home() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      color: "#4f3636",
      experience: 5,
    }
  });

  const onsubmit = (data: FormValues) => {
    const result = zodSchema.safeParse({
      gender: data.gender,
      hobbies: data.hobbies,
      country: data.country,
      age: data.age,
      color: data.color,
      experience: data.experience,
      resume: data.resume,
      website: data.website,
      address: data.address,
    });

    if (!result.success) {
      const zodErrors = result.error.flatten().fieldErrors;
      Object.entries(zodErrors).forEach(([field, messages]) => {
        if (messages?.length) {
          alert(`${field}: ${messages.join(", ")}`);
        }
      });
      return;
    }

    console.log("Form data valid:", data);
  };

  const passwordValue = watch("password");

  return (
    <div className="flex min-h-screen p-5 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <form
        onSubmit={handleSubmit(onsubmit)}
        action="submit"
        className="w-[800px] text-zinc-700 bg-amber-100 rounded p-16"
      >
        <h1 className="text-2xl font-bold text-center ">Information Form</h1>
        <div className="mt-10">
          <label className="block text-md font-medium text-gray-500">
            Name:
          </label>
          <input
            placeholder="Enter your full name"
            type="text"
            {...register("fullName", {
              required: "Name is required",
              minLength: { value: 3, message: "min name have 3 characters" },
              maxLength: { value: 30, message: "max name have 30 characters" },
              pattern: {
                value: /^[A-Za-z ]+$/,
                message: "name have only letter not numbers",
              },
              validate: (value) => {
                if (value.trim().split("").length < 2) {
                  return "please enter your full name (first + last)";
                }
                return true;
              },
            })}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          {errors.fullName && (
            <p className="text-red-500">{errors.fullName.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Email:
          </label>
          <input
            placeholder="Enter your email"
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid Email",
              },
              minLength: { value: 8, message: "email must be 8 character" },
              maxLength: {
                value: 50,
                message: "email cannot be more longer than 50 character",
              },
              validate: {
                noSpace: (value) =>
                  !/\s/.test(value) || "email not allowed space",
                emailFormat: (value) =>
                  value.endsWith("@gmail.com") || "email must be end gmail.com",
              },
            })}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Password:
          </label>
          <input
            placeholder="Enter your password"
            type="password"
            {...register("password", {
              required: "Password required",
              minLength: { value: 6, message: "Min 6 Characters" },
              maxLength: { value: 20, message: "Max 20 Character " },
              pattern: {
                value:
                  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
                message:
                  "password must be include upper, lower, number and specical character",
              },
              validate: {
                noSpace: (value) =>
                  !/\s/.test(value) || "password not have space",
                notCommon: (value) =>
                  !["123456", "password", "111111"].includes(value) ||
                  "password is too common",
              },
            })}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          {errors.password && (
            <p className="text-red-500">{errors.password.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Confirm Password:
          </label>
          <input
            placeholder="Enter your confirm password"
            type="Password"
            {...register("confirmPassword", {
              required: "Confirm your password",
              minLength: { value: 6, message: "Min 6 Characters" },
              maxLength: { value: 20, message: "Max 20 Character " },
              validate: (val) =>
                val === passwordValue || "password do not match",
            })}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          {errors.confirmPassword && (
            <p className="text-red-500">{errors.confirmPassword.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Phone Number:
          </label>
          <input
            placeholder="03XXXXXXXXX"
            type="tel"
            {...register("phone", {
              required: "Phone Number Required",
              pattern: {
                value: /^03\d{9}$/,
                message: "Number must start with 03 and be 11 digits",
              },
              validate: {
                noSpace: (value) => !/\s/.test(value) || "space not allowed",
              },
            })}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          {errors.phone && (
            <p className="text-red-500">{errors.phone.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Date of Birth:
          </label>
          <input
            placeholder="Enter your date of birth"
            type="date"
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...register("dob", {
              required: "DOB required",
              validate: {
                noFuture: (value) => {
                  const today = new Date();
                  const dob = new Date(value);
                  return dob <= today || "Date cannot be in the future";
                },
              },
            })}
          />
          {errors.dob && <p className="text-red-500">{errors.dob.message}</p>}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Time of Birth:
          </label>
          <input
            type="time"
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...register("tob", { required: "TOB required" })}
          />
          {errors.tob && <p className="text-red-500">{errors.tob.message}</p>}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Favorite Month:
          </label>
          <input
            type="month"
            placeholder="Enter your Favoriate Month"
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...register("fovMonth", { required: "Favorite month required" })}
          />
          {errors.fovMonth && <p>{errors.fovMonth.message}</p>}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Gender:
          </label>
          <span>Male</span>{" "}
          <input
            type="radio"
            value="male"
            className="mt-3"
            {...register("gender")}
          />
          <span className="ml-12">Female</span>{" "}
          <input
            type="radio"
            value="female"
            className="mt-3 "
            {...register("gender")}
          />
          {errors.gender && <p>{errors.gender.message}</p>}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Hobbies:
          </label>
          <span className="">Reading</span>
          <input
            type="checkbox"
            value="reading"
            className="mt-3 ml-2"
            {...register("hobbies")}
          />{" "}
          <span className="ml-10">Writing</span>
          <input
            type="checkbox"
            value="reading"
            className="mt-3 ml-2"
            {...register("hobbies")}
          />{" "}
          <span className="ml-10">Swimming</span>
          <input
            type="checkbox"
            value="reading"
            className="mt-3 ml-2"
            {...register("hobbies")}
          />{" "}
          <span className="ml-10">Dancing</span>
          <input
            type="checkbox"
            value="reading"
            className="mt-3 ml-2"
            {...register("hobbies")}
          />{" "}
          <span className="ml-10">Music</span>
          <input
            type="checkbox"
            value="reading"
            className="mt-3 ml-2"
            {...register("hobbies")}
          />{" "}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Country:
          </label>
          <select
            {...register("country")}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            <option value="">Select Country</option>
            <option value="pakistan">Pakistan</option>
            <option value="america">America</option>
            <option value="england">England</option>
            <option value="china">China</option>
            <option value="india">India</option>
            <option value="srilanka">Srilanka</option>
          </select>
          {errors.country && (
            <p className="text-red-500">{errors.country.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Age:
          </label>
          <input
            type="number"
            {...register("age")}
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400"
          />
          {errors.age && <p className="text-red-500">{errors.age.message}</p>}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Choose your favorite color:
          </label>
          <input
            type="color"
            className="mt-1 h-10 w-16 cursor-pointer rounded border border-zinc-300 "
            {...register("color")}
          />
          <label className="block mt-3 text-md font-medium text-gray-500">
            Experience Level range (0-10):
          </label>
          <input
            type="range"
            className="mt-1 h-10 w-full cursor-pointer rounded border border-zinc-300 "
            {...register("experience")}
            min={0}
            max={10}
          />
          <label className="block mt-3 text-md font-medium text-gray-500">
            Upload Your CV:
          </label>
          <input
            type="file"
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...register("resume")}
          />
          {errors.resume && <p>{errors.resume.message}</p>}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Your Website URL:
          </label>
          <input
            type="url"
            placeholder="https://example.com"
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...register("website")}
          />
          {errors.website && (
            <p className="text-red-500">{errors.website.message}</p>
          )}
          <label className="block mt-3 text-md font-medium text-gray-500">
            Address:
          </label>
          <textarea
            placeholder="Enter your address"
            className="mt-1 block w-full rounded-md border border-zinc-300 px-3 py-2 text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
            {...register("address")}
          />
          {errors.address && (
            <p className="text-red-500">{errors.address.message}</p>
          )}
        </div>
        <button
          type="submit"
          className="mt-10 w-full cursor-pointer bg-gray-700 text-white border border-white rounded-md font-semibold p-2 text-lg"
        >
          Submit Form
        </button>
      </form>
    </div>
  );
}
