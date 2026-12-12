//Rule:  paisa hamesha PAISE me (integer). Rs 100 = 1000 paise.
//Float (0.1 + 0.2) me galti aati hai, integer me nahi.

export const money = {
    type : Number,
    min : 0,
    default : 0,
    validate : {
        validator: Number.isInteger,
        message: 'Amount paise me (whole number) hona chahiye',
    },
}

export const toRupees = (paise) => paise/100;
export const toPaise = (rupees) => Math.round(rupees*100);

export const qty = {
    type : Number,
    required:true,
    min : 1,
    validate: {
        validator: Number.isInteger,
        message: 'Quantity whole number honi chahiye',
    },
};