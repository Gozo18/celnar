import { calcOrderTotals } from "./pricing"

jest.mock("query-string", () => ({}))

const totals = (itemsPrice: number, paymentMethod = "Převod") =>
  calcOrderTotals({ itemsPrice, deliveryMethod: "Messenger", paymentMethod })

describe("doprava zdarma od 2500 Kč", () => {
  it("pod hranicí se účtuje", () => {
    expect(totals(2499).shippingPrice).toBe("200.00")
  })

  it("od hranice je zdarma", () => {
    expect(totals(2500).totalPrice).toBe("2500.00")
  })

  it("dobírka se účtuje i při dopravě zdarma", () => {
    expect(totals(2500, "Hotovost").shippingPrice).toBe("30.00")
  })
})
