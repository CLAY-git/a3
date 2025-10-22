config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_customer_id = pform.get('fyj_account_flow__fyj_customer_id');
        var options= {
            whereSql: 'v_sales.fyj_customer_id = ?',
            whereValue: fyj_customer_id,
            whereType: 'string',
        };
        return options;
    }
 }