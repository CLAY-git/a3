Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Dataenable_state = Jxstar.findComboData('enable_state');
	var Datayesno = Jxstar.findComboData('yesno');
	var Datashelf_unit = Jxstar.findComboData('shelf_unit');

	var cols = [
	{col:{header:'状态', width:95, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_base_product__fyj_auditing',type:'string'}},
	{col:{header:'启用状态', width:103, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataenable_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataenable_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataenable_state.length; i++) {
				if (Dataenable_state[i][0] == value)
					return Dataenable_state[i][1];
			}
		}}, field:{name:'fyj_base_product__fyj_enable_state',type:'string'}},
	{col:{header:'货品编码', width:140, sortable:true}, field:{name:'fyj_base_product__fyj_product_code',type:'string'}},
	{col:{header:'货品名称', width:162, sortable:true}, field:{name:'fyj_base_product__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:182, sortable:true}, field:{name:'fyj_base_product__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:185, sortable:true}, field:{name:'fyj_base_product__fyj_product_type',type:'string'}},
	{col:{header:'主单位', width:100, sortable:true}, field:{name:'fyj_base_product__fyj_unit',type:'string'}},
	{col:{header:'多单位', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_is_multiunit',type:'string'}},
	{col:{header:'采购单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_pur_unit',type:'string'}},
	{col:{header:'销售单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_sales_unit',type:'string'}},
	{col:{header:'库存单位', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_store_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true}, field:{name:'fyj_base_product__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_type_code',type:'string'}},
	{col:{header:'序列号方案', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_coderule',type:'string'}},
	{col:{header:'货品图片', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_product_img',type:'string'}},
	{col:{header:'品牌', width:100, sortable:true}, field:{name:'fyj_base_product__fyj_brand',type:'string'}},
	{col:{header:'库存可用量', width:81, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'批号管理', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_use_batch',type:'string'}},
	{col:{header:'保质期提醒', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_use_shelf',type:'string'}},
	{col:{header:'保质期', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product__fyj_shelf_life',type:'int'}},
	{col:{header:'保质期单位', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datashelf_unit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datashelf_unit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datashelf_unit.length; i++) {
				if (Datashelf_unit[i][0] == value)
					return Datashelf_unit[i][1];
			}
		}}, field:{name:'fyj_base_product__fyj_shelf_unit',type:'string'}},
	{col:{header:'序列号管理', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_use_sn',type:'string'}},
	{col:{header:'库存上限', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_upper_limit',type:'float'}},
	{col:{header:'库存下限', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_lower_limit',type:'float'}},
	{col:{header:'最近进价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product__fyj_last_price',type:'int'}},
	{col:{header:'默认供应商', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_provider',type:'string'}},
	{col:{header:'默认仓库', width:142, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_house',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_base_product__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_product__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:141, sortable:true}, field:{name:'fyj_base_product__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:182, sortable:true}, field:{name:'fyj_base_product__fyj_memo',type:'string'}},
	{col:{header:'默认供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_provider_code',type:'string'}},
	{col:{header:'默认仓库编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_house_code',type:'string'}},
	{col:{header:'方案编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_rule_code',type:'string'}},
	{col:{header:'系统生成编码', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_product__system_create_code',type:'int'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_product_id',type:'string'}},
	{col:{header:'序列号方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_coderule_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_edit_deptid',type:'string'}},
	{col:{header:'默认仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_house_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_type_id',type:'string'}},
	{col:{header:'默认供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_provider_id',type:'string'}},
	{col:{header:'预留字段1', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_reserved_field_text1',type:'string'}},
	{col:{header:'预留字段2', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_reserved_field_text2',type:'string'}},
	{col:{header:'预留字段3', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_reserved_field_text3',type:'string'}},
	{col:{header:'预留字段4', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_reserved_field_text4',type:'string'}},
	{col:{header:'预留字段5', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_reserved_field_text5',type:'string'}},
	{col:{header:'预留字段6', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_reserved_field_num1',type:'float'}},
	{col:{header:'预留字段7', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_reserved_field_num2',type:'float'}},
	{col:{header:'预留字段8', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_reserved_field_num3',type:'float'}},
	{col:{header:'预留字段9', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_reserved_field_num4',type:'float'}},
	{col:{header:'预留字段10', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_reserved_field_num5',type:'float'}},
	{col:{header:'是否采购入库检验', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_pur_check',type:'string'}},
	{col:{header:'采购质检方案', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_pur_case_name',type:'string'}},
	{col:{header:'是否生产入库检验', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_work_check',type:'string'}},
	{col:{header:'生产质检方案', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_work_case_name',type:'string'}},
	{col:{header:'是否委外入库检验', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_entrust_check',type:'string'}},
	{col:{header:'委外质检方案', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_entrust_case_name',type:'string'}},
	{col:{header:'外购', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_is_pur',type:'string'}},
	{col:{header:'自制', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_is_work',type:'string'}},
	{col:{header:'委外', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_is_entrust',type:'string'}},
	{col:{header:'委外质检方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_entrust_case_id',type:'string'}},
	{col:{header:'生产质检方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_work_case_id',type:'string'}},
	{col:{header:'采购质检方案id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_pur_case_id',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_product__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_product__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_product__fyj_modify_userid',type:'string'}},
	{col:{header:'不计库存？', width:100, sortable:true, hidden:true, align:'center',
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
		}}, field:{name:'fyj_base_product__fyj_not_store',type:'string'}},
	{col:{header:'入库单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_pur_price',type:'float'}},
	{col:{header:'出库单价', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_base_product__fyj_out_price',type:'float'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_base_product'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;

    event.on('afterimport', function (e, retData) {
        var self = this;
        if (Ext.isEmpty(retData) || Ext.isEmpty(retData.data) || retData.data.length == 0)
            return;
        var newkeyid = '';
        var data = retData.data;
        for (var i = 0, n = data.length; i < n; i++) {
            newkeyid += data[i].newKeyId + ';';
        }
        var params = '';
        if (retData.destFunId == 'fyj_pur_order_det') {
            params = 'funid=fyj_pur_order_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upDeliveryDate';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        if (retData.destFunId == 'fyj_sales_order_det') {
            params = 'funid=fyj_sales_order_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upDeliveryDate2';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        if (retData.destFunId == 'fyj_process_route_product') {
            params = 'funid=fyj_process_route_product&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upProcessState';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        if (retData.destFunId == 'fyj_entrust_order_det') {
            params = 'funid=fyj_entrust_order_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upDeliveryDate';
            var hdcall = function (data) {
                retData.srcgrid.getStore().reload();
            }
            Request.postRequest(params, hdcall);
        }
        //if (retData.destFunId == 'fyj_pur_back_det') {
        //    params = 'funid=fyj_pur_back_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_product_out_det') {
        //    params = 'funid=fyj_product_out_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_entrust_back_det') {
        //    params = 'funid=fyj_entrust_back_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_entrust_mat_out_det') {
        //    params = 'funid=fyj_entrust_mat_out_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //       retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_other_out_det') {
        //    params = 'funid=fyj_other_out_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //   var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //   }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_work_pick_det') {
        //    params = 'funid=fyj_work_pick_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_product_borrow_det') {
        //    params = 'funid=fyj_product_borrow_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
        //if (retData.destFunId == 'fyj_product_split_f_det') {
        //    params = 'funid=fyj_product_split_f_det&newkeyid=' + newkeyid + '&pagetype=grid&eventcode=upPrice';
        //    var hdcall = function (data) {
        //        retData.srcgrid.getStore().reload();
        //    }
        //    Request.postRequest(params, hdcall);
        //}
    });
};

config.eventcfg = {
    revokeOrder: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            var endcall = function (data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_base_product&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) {
                params += '&keyid=' + records[i].get('fyj_base_product__fyj_product_id');
                var auditing = records[i].get('fyj_base_product__fyj_auditing');
                if (auditing != '3') {
                    JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
                    return;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    disable_product: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            self.grid.getStore().reload();
        }
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=2';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_base_product__fyj_product_id');
        }
        Request.postRequest(params, hdcall);
    },
    enable_product: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var hdcall = function () {
            self.grid.getStore().reload();
        }
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=1';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_base_product__fyj_product_id');
        }
        Request.postRequest(params, hdcall);
    },
	/**
	* public
	* 删除事件
	**/
	del2 : function() {
		var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records)) return;

		if (this.checkAudit()) return;
		if (this.fireEvent('beforedelete', this, records) == false) return;

		var self = this;
		var hdcall = function() {
			//取选择记录的主键值
			var params = 'funid='+ self.define.nodeid;
			for (var i = 0; i < records.length; i++) {
				params += '&keyid=' + records[i].get(self.define.pkcol);
			}

			//设置请求的参数
			params += '&pagetype=grid&eventcode=delete2';

			//删除后要处理的内容
			var endcall = function(data) {
				//统计主表中的统计字段值
				if (self.grid.gridNode.param.substat) {
					self.substat(self.grid);
				}
				self.fireEvent('afterdelete', self, data);
				//重新加载数据
				self.grid.getStore().reload();
			};

			//发送请求
			Request.postRequest(params, endcall);
		};
		//确定删除选择的记录吗？
		Ext.Msg.confirm(jx.base.hint, jx.project.tip153, function(btn) {
			if (btn == 'yes') {

				hdcall();
			}
		});
	}
}
		
	return new Jxstar.GridNode(config);
}