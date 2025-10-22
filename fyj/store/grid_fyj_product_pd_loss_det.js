Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'仓库名称', width:100, sortable:true}, field:{name:'fyj_product_pd_det__fyj_house_name',type:'string'}},
	{col:{header:'货品编码', width:131, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:133, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:119, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:113, sortable:true}, field:{name:'fyj_product_pd_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:100, sortable:true}, field:{name:'fyj_product_pd_det__fyj_unit',type:'string'}},
	{col:{header:'库存数量', width:130, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pd_det__fyj_store_num',type:'float'}},
	{col:{header:'批号', width:115, sortable:true}, field:{name:'fyj_product_pd_det__fyj_batch_code',type:'string'}},
	{col:{header:'库位名称', width:205, sortable:true}, field:{name:'fyj_product_pd_det__fyj_location_name',type:'string'}},
	{col:{header:'盘点数量', width:134, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pd_det__fyj_pd_num',type:'float'}},
	{col:{header:'差异数量', width:147, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_pd_det__fyj_diff_num',type:'float'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_location_code',type:'string'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_use_batch',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_use_sn',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_pd_det__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_shelf_unit',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd_det__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd_det__fyj_invalid_date',type:'date'}},
	{col:{header:'备注', width:217, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_det_memo',type:'string'}},
	{col:{header:'生成类型', width:153, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_create_type',type:'string'}},
	{col:{header:'是否盘点', width:147, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_pd_det__is_scan',type:'string'}},
	{col:{header:'货品条码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd_det__fyj_product_barcode',type:'string'}},
	{col:{header:'库存id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_store_id',type:'string'}},
	{col:{header:'来源id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__src_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_det_id',type:'string'}},
	{col:{header:'盘点单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_pd_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_product_id',type:'string'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_location_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd_det__fyj_house_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_pd_loss_det'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}