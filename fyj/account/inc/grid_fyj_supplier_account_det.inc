config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_supplier_id = pform.get('fyj_supplier_account__fyj_supplier_id');
        var options= {
            whereSql: 'v_pur_items.fyj_supplier_id = ?',
            whereValue: fyj_supplier_id,
            whereType: 'string',
        };
        return options;
    }
 }