/** @odoo-module */

import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { PaymentScreen } from "@point_of_sale/app/screens/payment_screen/payment_screen";
import { patch } from "@web/core/utils/patch";
import { onWillStart } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

const RESTRICTION_CLASS = "o_pos_order_only_user";

async function loadRestriction(component) {
    if (typeof component.paymentRestricted === "boolean") {
        return component.paymentRestricted;
    }
    const result = await component.orm.call(
        "pos.config",
        "get_current_user_payment_restriction",
        [[component.pos.config.id]]
    );
    component.paymentRestricted = Boolean(result && result.restricted);
    if (typeof document !== "undefined" && document.body) {
        document.body.classList.toggle(RESTRICTION_CLASS, component.paymentRestricted);
    }
    return component.paymentRestricted;
}

patch(ProductScreen.prototype, {
    setup() {
        super.setup(...arguments);
        this.orm = useService("orm");
        onWillStart(async () => {
            await loadRestriction(this);
        });
    },

    async fastValidate(paymentMethod) {
        if (await loadRestriction(this)) {
            return;
        }
        return super.fastValidate(paymentMethod);
    },
});

patch(PaymentScreen.prototype, {
    setup() {
        super.setup(...arguments);
        this.orm = useService("orm");
        onWillStart(async () => {
            await loadRestriction(this);
        });
    },

    async validateOrder(isForceValidate) {
        if (await loadRestriction(this)) {
            return;
        }
        return super.validateOrder(isForceValidate);
    },
});
