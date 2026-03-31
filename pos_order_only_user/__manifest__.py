{
    "name": "POS Order Only Users",
    "summary": "Hide payment actions for selected POS users",
    "version": "19.0.1.2.0",
    "category": "Point of Sale",
    "license": "LGPL-3",
    "author": "OpenAI",
    "depends": ["point_of_sale"],
    "data": [
        "views/res_users_views.xml",
    ],
    "assets": {
        "point_of_sale.assets_prod": [
            "pos_order_only_user/static/src/app/restrict_payment/restrict_payment.js",
            "pos_order_only_user/static/src/app/restrict_payment/restrict_payment.scss",
        ],
    },
    "installable": True,
    "application": False,
}
