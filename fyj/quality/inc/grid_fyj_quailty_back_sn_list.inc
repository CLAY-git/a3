config.eventcfg = {
    dataImportParam: function () {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_in_det_id = pform.get('fyj_entrust_quality__fyj_in_det_id');
        var fyj_quality_id = pform.get('fyj_entrust_quality__fyj_quality_id');
        var options = {
            whereSql: 'fyj_order_sn.fyj_src_det_id = ? and fyj_order_sn.fyj_sn_id not in (select fyj_quailty_back_sn_list.fyj_src_id from fyj_quailty_back_sn_list where fyj_quailty_back_sn_list.fyj_quality_id = ?)',
            whereValue: fyj_in_det_id+';'+fyj_quality_id,
            whereType: 'string;string',
        };
        return options;
    }
}