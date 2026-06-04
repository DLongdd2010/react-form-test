import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi } from "vitest";
import UserForm from "./UserForm";

test("form hiển thị đúng", () => {
  render(<UserForm onSubmit={vi.fn()} />);

  expect(screen.getByText("Tên")).toBeInTheDocument();
  expect(screen.getByText("Email")).toBeInTheDocument();
  expect(screen.getByText("Tuổi")).toBeInTheDocument();
});

test("hiển thị lỗi khi submit rỗng", async () => {
  const user = userEvent.setup();

  render(<UserForm onSubmit={vi.fn()} />);

  await user.click(screen.getByText("Gửi"));

  expect(await screen.findByText("Tên là bắt buộc")).toBeInTheDocument();
  expect(await screen.findByText("Email là bắt buộc")).toBeInTheDocument();
  expect(await screen.findByText("Tuổi là bắt buộc")).toBeInTheDocument();
});

test("email sai định dạng", async () => {
  const user = userEvent.setup();

  render(<UserForm onSubmit={vi.fn()} />);

  await user.type(screen.getByLabelText("Tên"), "A");
  await user.type(screen.getByLabelText("Email"), "abc");
  await user.type(screen.getByLabelText("Tuổi"), "20");

  await user.click(screen.getByText("Gửi"));

  expect(await screen.findByText("Email không hợp lệ")).toBeInTheDocument();
});

test("tuổi không hợp lệ", async () => {
  const user = userEvent.setup();

  render(<UserForm onSubmit={vi.fn()} />);

  await user.type(screen.getByLabelText("Tên"), "A");
  await user.type(screen.getByLabelText("Email"), "a@a.com");
  await user.type(screen.getByLabelText("Tuổi"), "10");

  await user.click(screen.getByText("Gửi"));

  expect(await screen.findByText("Tuổi phải >= 18")).toBeInTheDocument();
});

test("submit thành công", async () => {
  const user = userEvent.setup();
  const mockSubmit = vi.fn();

  render(<UserForm onSubmit={mockSubmit} />);

  await user.type(screen.getByLabelText("Tên"), "Nguyen Van A");
  await user.type(screen.getByLabelText("Email"), "a@a.com");
  await user.type(screen.getByLabelText("Tuổi"), "25");

  await user.click(screen.getByText("Gửi"));

  expect(mockSubmit).toHaveBeenCalledTimes(1);
});