from odoo import models


class PosConfig(models.Model):
    _inherit = "pos.config"

    def get_current_user_payment_restriction(self):
        self.ensure_one()
        user = self.env["res.users"].sudo().browse(self.env.uid)
        return {"restricted": bool(user.restrict_pos_payment)}
