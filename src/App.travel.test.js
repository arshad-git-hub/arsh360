import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("travel entries show trip details across paginated image-first cards", () => {
  render(<App />);
  fireEvent.click(
    within(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).getByRole("link", { name: "Travel" }),
  );

  const travelList = document.querySelector(".travel-list");
  expect(travelList).toBeInTheDocument();

  const firstCard = travelList.firstElementChild;
  expect(firstCard.className).toContain("record-card");
  expect(firstCard.firstElementChild).toHaveClass("record-image");
  expect(firstCard.lastElementChild).toHaveClass("record-card-main");
  expect(travelList.children).toHaveLength(9);
  expect(screen.getByRole("button", { name: "Travel page 1" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(
    screen.getByRole("heading", { name: "Qutub Minar" }),
  ).toBeInTheDocument();
  expect(screen.queryByText(/^With /)).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Travel page 2" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Travel page 3" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("button", { name: "Travel page 4" }),
  ).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Travel page 2" }));
  expect(screen.getByRole("button", { name: "Travel page 2" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(
    screen.getByRole("heading", { name: "Z Square Mall" }),
  ).toBeInTheDocument();
  expect(travelList.children).toHaveLength(9);

  fireEvent.click(screen.getByRole("button", { name: "Travel page 3" }));
  expect(screen.getByRole("button", { name: "Travel page 3" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(
    screen.getByRole("heading", { name: "Narpani Hotel" }),
  ).toBeInTheDocument();
  expect(screen.getByText("April 2026")).toBeInTheDocument();
  expect(screen.queryByText(/^With /)).not.toBeInTheDocument();
  expect(travelList.children).toHaveLength(6);
});

test("travel entries can be filtered by the requested cities", () => {
  render(<App />);
  fireEvent.click(
    within(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).getByRole("link", { name: "Travel" }),
  );

  const cityFilters = screen.getByLabelText("Filter travel by city");
  ["Lucknow", "New Delhi", "Kanpur", "Kota", "Nepal", "Others"].forEach(
    (city) => {
      expect(within(cityFilters).getByRole("button", { name: city })).toBeInTheDocument();
    },
  );

  fireEvent.click(within(cityFilters).getByRole("button", { name: "Kanpur" }));
  expect(screen.getByRole("heading", { name: "Z Square Mall" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Kanpur Zoo" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Lucknow Zoo" })).not.toBeInTheDocument();

  fireEvent.click(within(cityFilters).getByRole("button", { name: "Nepal" }));
  expect(screen.getByRole("heading", { name: "Supa Deurali Temple" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Rani Mahal" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Jaipur" })).not.toBeInTheDocument();

  fireEvent.click(within(cityFilters).getByRole("button", { name: "Others" }));
  expect(screen.getByRole("heading", { name: "Jaipur" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Taj Mahal" })).toBeInTheDocument();
});
