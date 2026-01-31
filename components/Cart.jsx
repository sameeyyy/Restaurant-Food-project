import { useCart } from "../Context/CartContext";
import "../Styling/cart.css";

function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart();

  return (
    <div className="cart-page">
      <div className="cart-card">
        <div className="cart-header">
          <h4>My Favourites</h4>
        </div>
        <div className="card-body">
          {cart.length === 0 ? (
            <div className="cart-empty">No items in cart</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Sr #</th>
                  <th>Dish</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td data-label="Product">{item.name}</td>
                    <td data-label="Price">{item.price}</td>
                    <td>{item.category}</td>
                    <td data-label="Qty">
                      <input
                        className="cart-qty"
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) =>
                          updateQty(item.id, e.target.valueAsNumber)
                        }
                      />
                    </td>
                    <td data-label="Subtotal">Rs {item.price * item.qty}</td>
                    <td>
                      <button
                        className="cart-remove"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {cart.length > 0 && (
            <div className="cart-total">Total: Rs {total}</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;
