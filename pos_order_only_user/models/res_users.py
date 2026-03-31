from odoo import fields, models


class ResUsers(models.Model):
    _inherit = "res.users"

    restrict_pos_payment = fields.Boolean(
        string="Order Only in POS",
        help=(
            "When enabled, this user can create POS orders but cannot access "
            "payment actions in the POS."
        ),
    )

    @property
    def SELF_READABLE_FIELDS(self):
        return super().SELF_READABLE_FIELDS + ["restrict_pos_payment"]
