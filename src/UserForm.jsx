import React from "react";
import { useForm } from "react-hook-form";

export default function UserForm({ onSubmit }) {
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      
      <div>
        <label htmlFor="name">Tên</label>
        <input
          id="name"
          {...register("name", { required: "Tên là bắt buộc" })}
        />
        {errors.name && <p>{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          {...register("email", {
            required: "Email là bắt buộc",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email không hợp lệ"
            }
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="age">Tuổi</label>
        <input
          id="age"
          type="number"
          {...register("age", {
            required: "Tuổi là bắt buộc",
            min: { value: 18, message: "Tuổi phải >= 18" },
            max: { value: 65, message: "Tuổi phải <= 65" }
          })}
        />
        {errors.age && <p>{errors.age.message}</p>}
      </div>

      <button type="submit">Gửi</button>
    </form>
  );
}