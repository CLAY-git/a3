config.eventcfg = {
	dataImportParam: function (srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
		var fyj_customer_id = pform.get('fyj_sales_order_invoice__fyj_customer_id');
		var options = {
			whereSql: 'fyj_sales_order.fyj_customer_id = ?',
			whereValue: fyj_customer_id,
			whereType: 'string',
		};
		return options;
    }
}