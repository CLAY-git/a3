config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_customer_id = pform.get('fyj_expected_pay_off__fyj_supplier_id');
        var options= {
            whereSql: 'v_pur.fyj_supplier_id = ?',
            whereValue: fyj_customer_id,
            whereType: 'string',
        };
        return options;
    }
 }