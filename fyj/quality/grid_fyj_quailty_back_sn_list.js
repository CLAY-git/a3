Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序列号', width:275, sortable:true}, field:{name:'fyj_quailty_back_sn_list__fyj_sn_code',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quailty_back_sn_list__fyj_src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quailty_back_sn_list__fyj_list_id',type:'string'}},
	{col:{header:'质检单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quailty_back_sn_list__fyj_quality_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_quailty_back_sn_list'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}