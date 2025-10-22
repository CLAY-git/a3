Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'序号', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_info_len_set_det__fyj_field_index',type:'int'}},
	{col:{header:'字段名称', width:147, sortable:true}, field:{name:'fyj_base_info_len_set_det__fyj_field_name',type:'string'}},
	{col:{header:'字段标题', width:170, sortable:true}, field:{name:'fyj_base_info_len_set_det__fyj_field_title',type:'string'}},
	{col:{header:'现有长度', width:100, sortable:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_info_len_set_det__fyj_data_size',type:'int'}},
	{col:{header:'*修改长度', width:100, sortable:true, align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			decimalPrecision:0, maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatInt()}, field:{name:'fyj_base_info_len_set_det__fyj_data_size_new',type:'int'}},
	{col:{header:'设置id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_info_len_set_det__fyj_set_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_info_len_set_det__fyj_det_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_base_info_len_set_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}