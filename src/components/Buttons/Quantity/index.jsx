// Quantity.js
import './style.scss';
import { useState } from 'react';

export default function Quantity({ onChange, value }) {
    const [quantity, setQuantity] = useState(value || 1);

    const handleChange = (e) => {
        const newQuantity = parseInt(e.target.value, 10);
        if (isNaN(newQuantity) || newQuantity <= 0) return;

        setQuantity(newQuantity);
        if (onChange) onChange(newQuantity);
    };

    return (
        <div className="number-input">
            <input
                type="number"
                className="number-input__field"
                value={quantity}
                min="1"
                onChange={handleChange}
            />
        </div>
    );
}
