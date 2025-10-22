Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'批号', width:128, sortable:true}, field:{name:'fyj_batch_list__fyj_batch_code',type:'string'}},
	{col:{header:'可用量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_batch_list__fyj_use_num',type:'float'}},
	{col:{header:'生产日期', width:134, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_batch_list__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:132, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_batch_list__fyj_invalid_date',type:'date'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_batch_list__fyj_list_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_batch_list__fyj_product_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_sel_batch'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}