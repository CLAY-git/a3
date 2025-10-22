Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datainouttype = Jxstar.findComboData('inouttype');
	var Dataall_inout_type = Jxstar.findComboData('all_inout_type');

	var cols = [
	{col:{header:'出入类型', width:63, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datainouttype
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datainouttype[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datainouttype.length; i++) {
				if (Datainouttype[i][0] == value)
					return Datainouttype[i][1];
			}
		}}, field:{name:'fyj_all_order_list__fyj_inouttype',type:'string'}},
	{col:{header:'单据类型', width:80, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataall_inout_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataall_inout_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataall_inout_type.length; i++) {
				if (Dataall_inout_type[i][0] == value)
					return Dataall_inout_type[i][1];
			}
		}}, field:{name:'fyj_all_order_list__fyj_order_type',type:'string'}},
	{col:{header:'单据单号', width:137, sortable:true}, field:{name:'fyj_all_order_list__fyj_main_code',type:'string'}},
	{col:{header:'订单号', width:128, sortable:true}, field:{name:'fyj_all_order_list__fyj_order_code',type:'string'}},
	{col:{header:'来源出库单号', width:125, sortable:true}, field:{name:'fyj_all_order_list__fyj_src_out_code',type:'string'}},
	{col:{header:'往来单位', width:151, sortable:true}, field:{name:'fyj_all_order_list__fyj_unit_name',type:'string'}},
	{col:{header:'仓库', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_house_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_sales_user',type:'string'}},
	{col:{header:'货品编码', width:126, sortable:true}, field:{name:'fyj_all_order_list__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:149, sortable:true}, field:{name:'fyj_all_order_list__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_product_type',type:'string'}},
	{col:{header:'单据数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_num',type:'float'}},
	{col:{header:'单据单位', width:62, sortable:true}, field:{name:'fyj_all_order_list__fyj_unit',type:'string'}},
	{col:{header:'单据单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_price',type:'float'}},
	{col:{header:'单据金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_money',type:'float'}},
	{col:{header:'库存数量', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_num_store',type:'float'}},
	{col:{header:'库存单位', width:71, sortable:true}, field:{name:'fyj_all_order_list__fyj_store_unit',type:'string'}},
	{col:{header:'库存单价', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_store_price',type:'float'}},
	{col:{header:'库存金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_store_money',type:'float'}},
	{col:{header:'库位名称', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_location_name',type:'string'}},
	{col:{header:'批号', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_batch_code',type:'string'}},
	{col:{header:'生产日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_all_order_list__fyj_product_date',type:'date'}},
	{col:{header:'失效日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_all_order_list__fyj_invalid_date',type:'date'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_all_order_list__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_all_order_list__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:153, sortable:true}, field:{name:'fyj_all_order_list__fyj_det_memo',type:'string'}},
	{col:{header:'往来单位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_all_order_list__fyj_unit_code',type:'string'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_all_order_list__fyj_audit_date',type:'date'}},
	{col:{header:'库位编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_all_order_list__fyj_location_code',type:'string'}},
	{col:{header:'数量(正负)', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_all_order_list__fyj_true_num',type:'float'}},
	{col:{header:'库位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_location_id',type:'string'}},
	{col:{header:'来源出库单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_src_out_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_edit_userid',type:'string'}},
	{col:{header:'订单id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_order_id',type:'string'}},
	{col:{header:'明细主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_det_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_sales_userid',type:'string'}},
	{col:{header:'往来单位id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_unit_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_list_id',type:'string'}},
	{col:{header:'货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_product_id',type:'string'}},
	{col:{header:'仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_house_id',type:'string'}},
	{col:{header:'订单明细id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_order_det_id',type:'string'}},
	{col:{header:'单据id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_main_id',type:'string'}},
	{col:{header:'是否反提交记录', width:100, sortable:true, hidden:true}, field:{name:'fyj_all_order_list__fyj_is_un',type:'string'}},
	{col:{header:'是否撤回', width:100, sortable:true, hidden:true}, field:{name:'fyj_all_order_list__fyj_is_revoke',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_all_order_list__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_all_order_list__fyj_type_code',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_all_order_list__fyj_type_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_all_order_list'
	};
	
	
	var storeNumrenderTask = function(val, metaData, record) {
     var order_type = record.get('fyj_all_order_list__fyj_order_type');
     var main_id = record.get('fyj_all_order_list__fyj_main_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showAllOrder( \''+ order_type +'\',\''+main_id+'\')">'+ val +'</a>';
     return html;
};

 var storeNumrenderTask2 = function(val, metaData, record) {
     var order_type = record.get('fyj_all_order_list__fyj_order_type');
     var fyj_order_id = record.get('fyj_all_order_list__fyj_order_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOrder( \''+ order_type +'\',\''+fyj_order_id+'\')">'+ val +'</a>';
     return html;
};

 var storeNumrenderTask3 = function(val, metaData, record) {
     var order_type = record.get('fyj_all_order_list__fyj_order_type');
     var fyj_src_type = '';
     if(order_type == '17'){
         fyj_src_type = '5';
     }else if(order_type == '18'){
         fyj_src_type = '2';
     }else if(order_type == '19'){
         fyj_src_type = '3';
     }else if(order_type == '20'){
         fyj_src_type = '4';
     }else if(order_type == '21'){
         fyj_src_type = '1';
     }else if(order_type == '24'){
         fyj_src_type = '6';
     }else if(order_type == '23'){
         fyj_src_type = '99';
     }
     var fyj_src_out_id = record.get('fyj_all_order_list__fyj_src_out_id');
     var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
     var html = '<a href="#" style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showOutPick( \''+ fyj_src_out_id +'\',\''+fyj_src_type+'\')">'+ val +'</a>';
     return html;
};


// cols  所有列  cols[i].field.name 列名
for (var i = 0; i < cols.length; i++) {
    if (cols[i].field.name == 'fyj_all_order_list__fyj_main_code' ) {
	   cols[i].col.renderer = storeNumrenderTask;
	}else if (cols[i].field.name == 'fyj_all_order_list__fyj_order_code' ) {
	   cols[i].col.renderer = storeNumrenderTask2;
	}else if (cols[i].field.name == 'fyj_all_order_list__fyj_src_out_code' ) {
	   cols[i].col.renderer = storeNumrenderTask3;
	}
}
		
	return new Jxstar.GridNode(config);
}